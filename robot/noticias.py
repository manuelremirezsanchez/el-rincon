"""Robot de El Rincón: cada mañana recoge titulares de periódicos públicos (por RSS),
quita los sucesos y las noticias tristes, los ordena por secciones y los guarda en datos/noticias.json.
También busca la dirección en directo de las emisoras de radio y la guarda en datos/radios.json.
Si algo falla, deja los archivos del día anterior (la web nunca se queda vacía).
Solo usa lo que trae Python (sin instalar nada)."""
import json, re, html, datetime, unicodedata, email.utils, urllib.request, urllib.parse, xml.etree.ElementTree as ET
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
                   r'tragedia|luto|pederast|narco|droga|juicio|condena|fiscal|polic[ií]a|guardia civil|okup|pandemia|brote|saltar|acoso|acosad|'
                   r'absoluci|absuelt|magistrad|audiencia nacional|tribunal|separaci|divorci|rumor|infidel|franco\b|puigdemont|'
                   r'plant[oó]n|peineta|jaleo|bronca|insult|odio|amenaz', re.I)
# Peleas y política dura: tampoco
PELEAS = re.compile(r'acusa|critica|arremete|carga contra|ataca|reprocha|exige|amenaz|pol[eé]mic|crisis|ruptura|vox\b|\bpp\b|psoe|'
                    r'sumar|podemos|junts|bildu|erc\b|moci[oó]n|dimisi|imputad|corrupci|esc[aá]ndalo|ultimátum|tensi[oó]n|sanci[oó]n|'
                    r'aranceles|nuclear|ir[aá]n|israel|gaza|ucrania|rusia|putin|trump|incómodo|insult', re.I)
# Lo que suena a buena noticia (exigente: no basta con una palabra suelta)
BUENAS = re.compile(r'solidari|voluntari|homenaje|centenari|cumple \d{2,3} años|\d{3} años|inaugura|abre sus puertas|reabre|'
                    r'nace |nacimiento|descubren|hallazgo|investigador|cient[ií]fic|vacuna|tratamiento|r[eé]cord mundial|'
                    r'premio nacional|premio princesa|patrimonio|aniversario|vecinos|pueblo|abuel|mayores|jubilad|centenaria', re.I)
MALAS_BUENAS = re.compile(r'indemniz|pago|rescate|deuda|dinero|euros|millones|denuncia|juzgad|tribunal', re.I)
# Programas de radio o tele (no son noticias)
PROGRAMA = re.compile(r' - \d{2}/\d{2}/\d{2}|^(el ojo cr[ií]tico|biblioteca nacional|las ma[ñn]anas|informe semanal)\b| - .* - ', re.I)

def reciente(it):
    for n in ('pubDate', '{http://purl.org/dc/elements/1.1/}date', '{http://www.w3.org/2005/Atom}published', '{http://www.w3.org/2005/Atom}updated'):
        e = it.find(n)
        if e is not None and e.text:
            try:
                t = email.utils.parsedate_to_datetime(e.text.strip())
            except Exception:
                try:
                    t = datetime.datetime.fromisoformat(e.text.strip().replace('Z', '+00:00'))
                except Exception:
                    continue
            if t.tzinfo is None:
                t = t.replace(tzinfo=datetime.timezone.utc)
            return datetime.datetime.now(datetime.timezone.utc) - t < datetime.timedelta(days=3)
    return False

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
        if not titulo or len(titulo) < 15 or not reciente(it) or FUERA.search(titulo + ' ' + texto) or PELEAS.search(titulo) or PROGRAMA.search(titulo):
            continue
        if len(titulo.split()) < 5 or titulo.startswith(('...', '…', '"', '“')):
            continue
        if texto.lower().startswith(titulo.lower()[:40]):
            texto = ''
        sec = 'buenas' if BUENAS.search(titulo) and not MALAS_BUENAS.search(titulo) and seccion != 'deportes' else seccion
        salida.append({'sec': sec, 't': titulo, 'x': texto, 'link': enlace if enlace.startswith('https://') else '', 'fuente': nombre})
    return salida

def noticias():
    todas, vistos = [], set()
    for seccion, nombre, url in FUENTES:
        try:
            for n in noticias_de(seccion, nombre, url):
                clave = re.sub(r'\W+', '', n['t'].lower())[:50]
                tema = ' '.join(n['t'].lower().split()[:2])
                if clave not in vistos and tema not in vistos:
                    vistos.add(clave)
                    vistos.add(tema)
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

def normal(t):
    t = unicodedata.normalize('NFD', t.lower())
    return re.sub(r'[^a-z0-9 ]+', ' ', ''.join(c for c in t if unicodedata.category(c) != 'Mn')).split()

# Trozos de dirección que delatan una emisora local o regional
LOCALES = ('copesedes', 'sedes/', '_aso_', 'ser_mas_', '/and/', '/ara/', '/cnr/', '/cat/', '/gal/', '/eus/', '/val/', '/mad/',
           'sansebastian', 'tenerife', 'albacete', 'granada', 'valladolid', 'moron', 'sevilla', 'bilbao', 'barcelona')

# Regiones y ciudades que una emisora local dice en su nombre (icy-name) al conectarse
REGIONES = ('canarias', 'tenerife', 'gran canaria', 'andalucia', 'aragon', 'catalunya', 'cataluna', 'galicia', 'euskadi',
            'pais vasco', 'asturias', 'cantabria', 'rioja', 'navarra', 'murcia', 'extremadura', 'baleares', 'mallorca',
            'castilla', 'albacete', 'granada', 'valladolid', 'sevilla', 'malaga', 'bilbao', 'barcelona', 'zaragoza', 'san sebastian')

def es_local(url):
    u = url.lower()
    return any(t in u for t in LOCALES)

# Palabras que pueden ir en el nombre de una emisora nacional sin delatar una ciudad
GENERICAS = {'radio', 'cadena', 'directo', 'vivo', 'en', 'online', 'stream', 'espana', 'nacional', 'oficial', 'emisora',
             'live', 'fm', 'am', 'de', 'la', 'el', 'y', 'mp3', 'aac', 'high', 'low', 'main', 'rne', 'rtve', 'spain', 'es',
             'ocaac', 'oc'}  # así llama Onda Cero a su emisora nacional

def nombre_raro(icy, permitidas):
    """La palabra del nombre (icy-name) que sobra: una ciudad o algo que no es el nombre de la cadena.
    Así cae «Cadena 100 Benidorm» aunque Benidorm no esté en ninguna lista."""
    junto = ''.join(sorted(permitidas, key=len))
    for t in normal(icy):
        if t.isdigit() or t in GENERICAS or t in permitidas:
            continue
        if len(t) <= 3 or t in junto or any(t in p or p in t for p in permitidas if len(p) > 3):
            continue  # trozos de nombres mal escritos por la emisora («cla sica», «radiomarca»)
        return t
    return None

def suena(url, permitidas):
    """Escucha unos segundos: True si llega sonido y el nombre que dice la emisora es solo el de la cadena."""
    try:
        r = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'ElRincon/1.0', 'Icy-MetaData': '1'}), timeout=12)
        tipo = (r.headers.get('content-type') or '').lower()
        icy = r.headers.get('icy-name') or ''
        datos = r.read(16000)
        final = r.geturl()
        r.close()
    except Exception as e:
        print('  ✗ no suena', url[:90], str(e)[:80])
        return False
    nombre = ' '.join(normal(icy))
    raro = nombre_raro(icy, permitidas)
    if any(t in nombre for t in REGIONES) or es_local(final) or raro:
        print('  ✗ es local o desconocida:', repr(icy), '(sobra «%s»)' % raro if raro else '', url[:90])
        return False
    ok = len(datos) >= 8000 and ('audio' in tipo or 'mpeg' in tipo or 'aac' in tipo or 'ogg' in tipo)
    print('  ' + ('✓' if ok else '✗ no es sonido'), tipo, repr(icy), url[:90])
    return ok

def radios():
    texto = (RAIZ / 'datos' / 'vida.js').read_text(encoding='utf-8')
    lista = re.findall(r"id:'([^']+)',\s*t:'([^']*)',\s*buscar:'([^']+)'[^\n]*?urls:\[([^\]]*)\]", texto)
    salida = {}
    for ident, titulo, nombres, fijas in lista:
        permitidas = set(normal(titulo + ' ' + nombres.replace('|', ' ')))
        print('radio', ident, '· direcciones fijas:')
        # 1.º las direcciones fijas de datos/vida.js (las oficiales), comprobadas una a una
        urls = [u for u in re.findall(r"'([^']+)'", fijas) if suena(u, permitidas)]
        # 2.º si faltan, las del listado público radio-browser, solo con el nombre EXACTO
        print('radio', ident, '· listado público:')
        for nombre in nombres.split('|'):
            if len(urls) >= 3:
                break
            for servidor in ('https://all.api.radio-browser.info', 'https://de2.api.radio-browser.info', 'https://nl1.api.radio-browser.info', 'https://at1.api.radio-browser.info'):
                try:
                    q = urllib.parse.urlencode({'name': nombre, 'countrycode': 'ES', 'hidebroken': 'true', 'order': 'votes', 'reverse': 'true', 'limit': 20})
                    datos = json.loads(leer(servidor + '/json/stations/search?' + q))
                except Exception as e:
                    print('✗ radio', nombre, servidor, e)
                    continue
                buscado = normal(nombre)
                for d in datos:
                    u = d.get('url_resolved', '')
                    # «COPE Tenerife» o «SER Madrid» no valen: a la hora de comer dan las noticias de su ciudad
                    if normal(d.get('name', '')) == buscado and not d.get('hls') and u.startswith('https://') and not es_local(u) and u not in urls and suena(u, permitidas):
                        urls.append(u)
                    if len(urls) >= 3:
                        break
                break
        if urls:
            salida[ident] = urls[:3]
        print('radio', ident, '→', len(urls), 'que suenan')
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
