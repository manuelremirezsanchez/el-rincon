"""Robot de El Rincón: cada mañana recoge titulares de periódicos públicos (por RSS),
quita los sucesos y las noticias tristes, los ordena por secciones y los guarda en datos/noticias.json.
También busca la dirección en directo de las emisoras de radio y la guarda en datos/radios.json.
Si algo falla, deja los archivos del día anterior (la web nunca se queda vacía).
Solo usa lo que trae Python (sin instalar nada)."""
import json, re, html, datetime, urllib.request, urllib.parse, xml.etree.ElementTree as ET
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
UA = {'User-Agent': 'ElRinconBot/1.0 (+https://manuelremirezsanchez.github.io/el-rincon/)'}

FUENTES = [
    # (sección, nombre, dirección del RSS)
    ('espana', 'RTVE', 'https://api2.rtve.es/rss/temas_noticias.xml'),
    ('espana', '20minutos', 'https://www.20minutos.es/rss/'),
    ('espana', 'El País', 'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/portada'),
    ('espana', 'Europa Press', 'https://www.europapress.es/rss/rss.aspx'),
    ('deportes', 'RTVE Deportes', 'https://api2.rtve.es/rss/temas_deportes.xml'),
    ('deportes', 'Marca', 'https://e00-marca.uecdn.es/rss/portada.xml'),
    ('deportes', '20minutos', 'https://www.20minutos.es/rss/deportes/'),
    ('cultura', 'RTVE Cultura', 'https://api2.rtve.es/rss/temas_cultura.xml'),
    ('cultura', 'El País Cultura', 'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/cultura/portada'),
]

# Lo que NO queremos: sucesos y noticias tristes o duras
FUERA = re.compile(r'muert|muere|mueren|fallec|asesin|mat[aó] a|crimen|cad[aá]ver|homicid|violaci|violad|agresi|apuñal|tirote|disparo|'
                   r'accident|atropell|herid|v[ií]ctima|detenid|arrest|prisi[oó]n|c[aá]rcel|robo|atraco|estafa|incendi|explosi|bomba|'
                   r'terror|yihad|guerra|bombarde|misil|ataque|masacre|abus|maltrat|machist|sexual|suicid|ahog|desaparec|secuestr|'
                   r'tragedia|luto|pederast|narco|droga|juicio|condena|fiscal|polic[ií]a|guardia civil|okup|pandemia|brote', re.I)
# Lo que suena a buena noticia
BUENAS = re.compile(r'r[eé]cord|premi|solidari|voluntari|rescat|salva|homenaje|centenari|cumple \d+|inaugura|abre sus puertas|'
                    r'cura|avance|descubr|logra|consigue|celebra|fiesta|aniversario|ayuda|dona|regala|reabre|nace|nacimiento|'
                    r'abuel|mayores|jubilad|alegr|sonris|emocion', re.I)

def limpiar(t):
    t = html.unescape(re.sub(r'<[^>]+>', ' ', t or ''))
    return re.sub(r'\s+', ' ', t).strip()

def frase(t, maximo=220):
    t = limpiar(t)
    if len(t) <= maximo:
        return t
    corte = t[:maximo]
    p = max(corte.rfind('. '), corte.rfind('; '))
    return (corte[:p + 1] if p > 80 else corte.rsplit(' ', 1)[0] + '…')

def leer(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=25) as r:
        return r.read()

def noticias_de(seccion, nombre, url):
    raiz = ET.fromstring(leer(url))
    items = raiz.findall('.//item') or raiz.findall('.//{http://www.w3.org/2005/Atom}entry')
    salida = []
    for it in items[:30]:
        def campo(*nombres):
            for n in nombres:
                e = it.find(n)
                if e is not None and (e.text or e.get('href')):
                    return e.text or e.get('href')
            return ''
        titulo = limpiar(campo('title', '{http://www.w3.org/2005/Atom}title'))
        texto = frase(campo('description', '{http://www.w3.org/2005/Atom}summary', '{http://purl.org/rss/1.0/modules/content/}encoded'))
        enlace = limpiar(campo('link', '{http://www.w3.org/2005/Atom}link'))
        if not titulo or len(titulo) < 15 or FUERA.search(titulo + ' ' + texto):
            continue
        if texto.lower().startswith(titulo.lower()[:40]):
            texto = ''
        sec = 'buenas' if BUENAS.search(titulo) and seccion != 'deportes' else seccion
        salida.append({'sec': sec, 't': titulo, 'x': texto, 'link': enlace if enlace.startswith('https://') else '', 'fuente': nombre})
    return salida

def noticias():
    todas, vistos = [], set()
    for seccion, nombre, url in FUENTES:
        try:
            for n in noticias_de(seccion, nombre, url):
                clave = re.sub(r'\W+', '', n['t'].lower())[:50]
                if clave not in vistos:
                    vistos.add(clave)
                    todas.append(n)
            print('✓', nombre, url)
        except Exception as e:
            print('✗', nombre, url, e)
    por_sec = {}
    for n in todas:
        por_sec.setdefault(n['sec'], []).append(n)
    elegidas = []
    for s, maximo in (('espana', 10), ('buenas', 8), ('deportes', 8), ('cultura', 6)):
        elegidas += por_sec.get(s, [])[:maximo]
    return elegidas

MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
DIAS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo']

def radios():
    lista = re.findall(r"id:'([^']+)',\s*t:'[^']*',\s*buscar:'([^']+)'", (RAIZ / 'datos' / 'vida.js').read_text(encoding='utf-8'))
    salida = {}
    for ident, nombre in lista:
        for servidor in ('https://de1.api.radio-browser.info', 'https://nl1.api.radio-browser.info'):
            try:
                q = urllib.parse.urlencode({'name': nombre, 'countrycode': 'ES', 'hidebroken': 'true', 'order': 'votes', 'reverse': 'true', 'limit': 10})
                datos = json.loads(leer(servidor + '/json/stations/search?' + q))
                urls = [d['url_resolved'] for d in datos if not d.get('hls') and d.get('url_resolved', '').startswith('https://')]
                if urls:
                    salida[ident] = urls[:3]
                    break
            except Exception as e:
                print('✗ radio', nombre, e)
    return salida

def main():
    hoy = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=1)))
    lista = noticias()
    destino = RAIZ / 'datos' / 'noticias.json'
    if len(lista) >= 5:
        destino.write_text(json.dumps({'fecha': hoy.strftime('%Y-%m-%d'),
                                       'fechaTexto': f'Noticias del {DIAS[hoy.weekday()]} {hoy.day} de {MESES[hoy.month - 1]}',
                                       'noticias': lista}, ensure_ascii=False, indent=1), encoding='utf-8')
        print('Noticias guardadas:', len(lista))
    else:
        print('Pocas noticias (', len(lista), '): se dejan las de ayer')
    r = radios()
    if len(r) >= 3:
        (RAIZ / 'datos' / 'radios.json').write_text(json.dumps({'fecha': hoy.strftime('%Y-%m-%d'), 'radios': r}, ensure_ascii=False, indent=1), encoding='utf-8')
        print('Radios guardadas:', len(r))

if __name__ == '__main__':
    main()
