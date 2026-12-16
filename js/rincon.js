/* El Rincón — versión 2: pantalla de inicio y primera configuración.
   Cada pantalla es una función que devuelve su contenido. La dirección (#inicio, #llamar…)
   dice qué pantalla se ve. Lo que elige cada persona se guarda solo en su móvil (localStorage). */
(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var app=$('app');
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var st={
  get:function(k,d){try{var v=localStorage.getItem('rincon.'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},
  set:function(k,v){try{localStorage.setItem('rincon.'+k,JSON.stringify(v))}catch(e){}}
};
var copia=function(o){return JSON.parse(JSON.stringify(o))};

/* ---------- Lo que ofrece El Rincón ----------
   Las que todavía no están rehechas abren la versión anterior (antes.html). */
var SECCIONES={
  jugar:    {t:'Jugar',               sub:'Refranes y juegos',          charla:'Jugar un rato',            c:'#e4572e',cl:'#ffe1cf',col:'terra',href:'#jugar'},
  llamar:   {t:'Llamar',              sub:'A su familia',               charla:'Llamar a mi familia',      c:'#2e9d57',cl:'#d6f0dc',col:'verde',href:'#llamar'},
  engano:   {t:'¿Este mensaje es un timo?',corto:'¿Es un timo?',sub:'Mírelo aquí antes de contestar', charla:'Mirar si un mensaje es un timo',     c:'#c8102e',cl:'#fde0e3',col:'miel',href:'#engano'},
  aprender: {t:'Clases del móvil',     sub:'Su lección de hoy',          charla:'Aprender algo del móvil',  c:'#2a6bc0',cl:'#dbe8fb',col:'azul',href:'#aprender'},
  noticias: {t:'Noticias',            sub:'El periódico de hoy',        charla:'Ver las noticias',         c:'#a8740a',cl:'#fbedc8',col:'ciruela',href:'#noticias'},
  radio:    {t:'Radio',               sub:'Poner la radio',             charla:'Poner la radio',           c:'#c2410c',cl:'#ffe4d1',col:'naranja',href:'#radio'},
  tiempo:   {t:'El tiempo',           sub:'¿Qué tiempo hace hoy?',      charla:'Ver qué tiempo hace',      c:'#0e7490',cl:'#d4f1f7',col:'turquesa',href:'#tiempo'},
  recuerdos:{t:'Contar mi vida',      sub:'Una pregunta cada día',      charla:'Contar un recuerdo',       c:'#6b4fb3',cl:'#e8e0fa',col:'lavanda',href:'#recuerdos'},
  avisos:   {t:'Mis avisos',          sub:'Pastillas y citas',          charla:'Mis pastillas y citas',    c:'#be185d',cl:'#fce0ee',col:'rosa',href:'#avisos'},
  lupa:     {t:'Lupa',                sub:'Leer la letra pequeña',      charla:'Usar la lupa',             c:'#475569',cl:'#e2e8f0',col:'pizarra',href:'#lupa'}
};
/* Los 5 estilos. La B es la de siempre (y la que sale si la persona está sola). */
var TEMAS=[
  {id:'b',t:'Ilustrado ⭐ Recomendado',x:'El más fácil de entender para personas que no saben de móviles'},
  {id:'a',t:'Cálido',x:'Tranquilo, color crema'},
  {id:'c',t:'Revista',x:'Elegante, como un periódico'},
  {id:'d',t:'Postales',x:'Azulejos y postales'},
  {id:'e',t:'Conversación',x:'Como un WhatsApp con Rosa'}
];
var COLOR_BARRA={f:'#f5eee1',a:'#fbf3e6',b:'#bfe3f5',c:'#f5efe3',d:'#f4f0e6',e:'#1f6f5c'};
/* Desde el rediseño de diciembre de 2026 hay un solo estilo para todos: «papel y tinta» (f). Lo guardado en cfg.tema no se borra. */
var ponerTema=function(t){t='f';document.documentElement.setAttribute('data-tema',t);var m=document.querySelector('meta[name=theme-color]');if(m)m.content=COLOR_BARRA[t]||'#ffffff'};
var glifo=function(id){return '<svg class="glifo" viewBox="0 0 24 24" aria-hidden="true"><use href="#g-'+id+'" xlink:href="#g-'+id+'"/></svg>'};
/* En el estilo papel, las secciones se dibujan con su círculo de color; el resto (planta, Rosa) con su dibujo de siempre */
var icono=function(id,tam){if(SECCIONES[id])return '<span class="bola" style="--o:var(--'+SECCIONES[id].col+');width:'+tam+'px;height:'+tam+'px" aria-hidden="true">'+glifo(id)+'</span>';return iconoDibujo(id,tam)};
var iconoDibujo=function(id,tam){return '<svg class="dib" width="'+tam+'" height="'+tam+'" aria-hidden="true"><use xlink:href="#i-'+id+'" href="#i-'+id+'"/></svg>'};
var ORDEN=['jugar','llamar','engano','aprender','noticias','radio','tiempo','recuerdos','avisos','lupa'];
var MAX_INICIO=4, MAX_PERSONAS=6;
var LETRAS=[{px:22,t:'Normal'},{px:26,t:'Grande'},{px:30,t:'Muy grande'}];

/* ---------- Configuración guardada ---------- */
var porDefecto=function(){return {nombre:'',gustos:['llamar','jugar','aprender','engano'],personas:[],fs:26,tema:'b'}};
var cfg=st.get('cfg',null);
/* Si se cambia en otra pestaña o ventana, se recoge aquí también */
window.addEventListener('storage',function(e){if(e.key==='rincon.cfg')cfg=st.get('cfg',cfg)});
/* 12/12/2026: los botones de siempre cambian (sale Noticias en vez de comprobar un mensaje). Solo si nadie los había tocado. */
if(cfg&&cfg.gustos&&cfg.gustos.join()==='jugar,llamar,engano,aprender'){cfg.gustos=['jugar','llamar','aprender','noticias'];st.set('cfg',cfg)}
/* Rediseño (12/2026): quien tenía los botones de siempre sin tocar pasa a Llamar, Jugar, Clases y ¿Es un timo? (Noticias sigue en «Más cosas») */
if(cfg&&cfg.gustos&&cfg.gustos.join()==='jugar,llamar,aprender,noticias'){cfg.gustos=['llamar','jugar','aprender','engano'];st.set('cfg',cfg)}
/* Si ya tenía una persona de confianza de la versión anterior, la aprovechamos */
var migrar=function(c){
  if(c.personas.length)return c;
  var n=st.get('tName',''),t=st.get('tPhone','');
  if(t)c.personas.push({n:n||'Mi persona de confianza',t:t});
  return c;
};
var guardar=function(c){
  cfg=c;st.set('cfg',c);st.set('fs',c.fs);
  /* La versión anterior usa la primera persona para su botón verde */
  if(c.personas[0]){st.set('tName',c.personas[0].n);st.set('tPhone',c.personas[0].t)}
};
var ponerLetra=function(px){document.documentElement.style.setProperty('--fs',px+'px')};
ponerLetra((cfg&&cfg.fs)||st.get('fs',26));
ponerTema(cfg&&cfg.tema);

/* Si se está cambiando una sola cosa (desde el panel de la familia o desde Llamar),
   al pulsar «Seguir» se guarda y se vuelve a donde estaba. */
var avanzar=function(b,siguientePaso){
  if(b.volverA){var a=b.volverA;delete b.volverA;guardar(b);st.set('borrador',null);location.hash=a}
  else{guardarBorrador(b);location.hash=siguientePaso}
};
var etiquetaPaso=function(b,n){return b.volverA?'':'<p class="paso">Paso '+n+' de 4</p>'};
/* Borrador mientras se hace la configuración (por si se recarga la página a mitad) */
var borrador=function(){return st.get('borrador',null)||migrar(cfg?copia(cfg):porDefecto())};
var guardarBorrador=function(b){st.set('borrador',b)};

/* ---------- Voz ---------- */
var hayVoz='speechSynthesis' in window;
/* Mientras habla, el botón Escuchar se convierte en «Parar» (hay móviles que no avisan al terminar: se mira cada medio segundo) */
var vigilaVoz=null;
var botonHablando=function(si){
  var b=$('escuchar');if(!b)return;
  b.classList.toggle('hablando',si);b.querySelector('span').textContent=si?'Parar':'Escuchar';
  clearInterval(vigilaVoz);
  if(si)vigilaVoz=setInterval(function(){try{if(!speechSynthesis.speaking&&!speechSynthesis.pending)botonHablando(false)}catch(e){botonHablando(false)}},500);
};
var callar=function(){try{speechSynthesis.cancel()}catch(e){}botonHablando(false)};
var decir=function(texto){
  try{
    callar();
    var limpio=texto.replace(/[←-⇿☀-➿️]|[\uD83C-\uDBFF][\uDC00-\uDFFF]/g,' ').replace(/\s+/g,' ').trim();
    var u=new SpeechSynthesisUtterance(limpio);u.lang='es-ES';u.rate=(cfg&&cfg.vozVel)||.9;
    u.onend=u.onerror=function(){botonHablando(false)};
    speechSynthesis.speak(u);setTimeout(function(){botonHablando(true)},50);
  }catch(e){}
};
if(!hayVoz)$('escuchar').hidden=true;
var leerPantalla=function(){
  /* Lee lo que hay en la pantalla: el título, los textos y lo que dice cada botón */
  var partes=[];
  app.querySelectorAll('h1,h2,p,li,label,a.tj,a.llamada,.globo,button:not(.familia):not(.nodo)').forEach(function(el){
    if(el.closest('[hidden]'))return;
    var t=(el.getAttribute('aria-label')||el.innerText||'').trim();
    if(t)partes.push(t.replace(/\n+/g,'. '));
  });
  decir(partes.join('. '));
};
/* Hasta que lo usen la primera vez, el botón de Escuchar va resaltado (quieto, sin latir) */
if(hayVoz&&!st.get('escuchado',false))$('escuchar').classList.add('invita');
$('escuchar').onclick=function(){$('escuchar').classList.remove('invita');st.set('escuchado',true);if($('escuchar').classList.contains('hablando'))callar();else leerPantalla()};

/* ---------- Ayudas ---------- */
var saludoHora=function(){var h=new Date().getHours();return h<13?'Buenos días':h<21?'Buenas tardes':'Buenas noches'};
var hoy=function(){var s=new Date().toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'});return s.charAt(0).toUpperCase()+s.slice(1)};
var soloNumeros=function(t){return String(t||'').replace(/\D/g,'')};
var telefonoValido=function(t){var d=soloNumeros(t);return d.length>=9&&d.length<=15};
var enlaceLlamada=function(t){var d=soloNumeros(t);if(d.length===9)d='+34'+d;else if(d.indexOf('00')===0)d='+'+d.slice(2);else if(String(t).trim().charAt(0)==='+')d='+'+d;return 'tel:'+d};
/* Al escribir un teléfono se ponen solos los espacios: 687 234 987 */
var conEspacios=function(v){
  var pre='',d=String(v||'');
  var m=d.match(/^\s*(\+|00)\s*(34)?/);
  if(m){pre=(m[1]==='+'?'+':'00')+(m[2]?m[2]+' ':'');d=d.slice(m[0].length)}
  d=soloNumeros(d).slice(0,15);
  return pre+d.replace(/(\d{3})(?=\d)/g,'$1 ');
};
document.addEventListener('input',function(e){
  var el=e.target;if(!el||el.type!=='tel')return;
  var alFinal=el.selectionStart==null||el.selectionStart>=el.value.length;
  var nuevo=conEspacios(el.value);
  if(nuevo!==el.value&&alFinal&&!(e.inputType||'').match(/^delete/))el.value=nuevo;
},true);
document.addEventListener('blur',function(e){var el=e.target;if(el&&el.type==='tel'&&el.value)el.value=conEspacios(el.value)},true);
/* WhatsApp: en el móvil se abre la aplicación directamente (sin la página intermedia),
   así al volver se sigue viendo El Rincón. Si no tiene WhatsApp, se abre la página normal. */
var esMovil=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="https://wa.me/"]');
  if(!a||!esMovil)return;
  var u;try{u=new URL(a.href)}catch(_){return}
  var tel=u.pathname.replace(/\D/g,''),txt=u.searchParams.get('text')||'';
  e.preventDefault();
  var fuera=false,marca=function(){if(document.hidden)fuera=true};
  document.addEventListener('visibilitychange',marca);
  location.href='whatsapp://send?'+(tel?'phone='+tel+'&':'')+'text='+encodeURIComponent(txt);
  setTimeout(function(){
    document.removeEventListener('visibilitychange',marca);
    /* En iPhone el propio móvil pregunta «¿Abrir en WhatsApp?», así que allí no se hace nada más */
    if(!fuera&&!document.hidden&&/Android/i.test(navigator.userAgent))location.href=a.href;
  },2500);
});
var bonito=function(t){var d=soloNumeros(t);return d.length===9?d.replace(/(\d{3})(\d{3})(\d{3})/,'$1 $2 $3'):String(t)};
/* Un botón grande de la pantalla de inicio, dibujado según el estilo elegido */
var botonSeccion=function(id,i){
  var s=SECCIONES[id],tema=(cfg&&cfg.tema)||'b';
  var titulo=s.t,sub=s.sub,charla=s.charla;
  if(id==='llamar'&&cfg&&cfg.personas.length===1){titulo='Llamar a '+cfg.personas[0].n;charla=titulo}
  if(id==='llamar'&&cfg&&cfg.personas.length>1)sub=cfg.personas.slice(0,2).map(function(p){return p.n}).join(', ')+(cfg.personas.length>2?'…':'');
  var col='style="--c:'+s.c+';--cl:'+s.cl+'"',a='<a class="tj" '+col+' href="'+s.href+'">';
  /* Estilo único «papel y tinta»: ficha de color con el dibujo dentro de un círculo.
     (Lo que sigue a este return es de los estilos antiguos a…e, que ya no se usan.) */
  {
    if(s.corto&&titulo===s.t)titulo=s.corto;
    return '<a class="tj" style="--o:var(--'+s.col+');--oc:var(--'+s.col+'-c)" href="'+s.href+'"><span class="bola" aria-hidden="true">'+glifo(id)+'</span><b>'+esc(titulo)+'</b></a>';
  }
  if(tema==='b')return a+'<span class="img">'+icono(id,92)+'</span><b>'+esc(titulo)+'</b></a>';
  if(tema==='c')return a+'<span class="num">0'+(i+1)+'</span><span class="txt"><b>'+esc(titulo)+'</b><small>'+esc(sub)+'</small></span><span class="img">'+icono(id,58)+'</span></a>';
  if(tema==='d')return a+'<span class="img">'+icono(id,78)+'</span><span class="txt"><b>'+esc(titulo)+'</b><small>'+esc(sub)+'</small></span><span class="sello" aria-hidden="true">★</span></a>';
  if(tema==='e')return a+'<span class="img">'+icono(id,46)+'</span><b>'+esc(charla)+'</b></a>';
  return a+'<span class="img">'+icono(id,84)+'</span><span class="txt"><b>'+esc(titulo)+'</b><small>'+esc(sub)+'</small></span></a>';
};
/* La cabecera de la pantalla de inicio en cada estilo */
var PAISAJE='<div class="paisaje" aria-hidden="true"><svg class="colina" viewBox="0 0 390 40" preserveAspectRatio="none"><path d="M0 24q60-30 130-8t130-6 130 4v26H0z" fill="#9fd39b"/></svg>'+
  '<svg class="casas" viewBox="0 0 150 72" width="150" height="72"><rect x="10" y="30" width="46" height="42" fill="#fff4dc"/><path d="M4 32l29-24 29 24z" fill="#d9774a"/><rect x="26" y="50" width="14" height="22" fill="#a86a3c"/><rect x="74" y="40" width="36" height="32" fill="#fde7c4"/><path d="M69 42l23-18 23 18z" fill="#c4643a"/><rect class="ventana" x="84" y="48" width="10" height="10" fill="#7fb7e0"/></svg>'+
  '<svg class="flor" viewBox="0 0 44 50" width="44" height="50"><path d="M22 50V22" stroke="#3f7d43" stroke-width="4"/><path d="M22 32c0-14-10-20-20-18 1 10 9 17 20 18z" fill="#6bb36b"/><path d="M22 28c0-13 10-20 20-18-1 10-9 16-20 18z" fill="#4e9a52"/><circle cx="22" cy="14" r="7" fill="#ff8fa3"/></svg></div>';
var cabecera=function(){
  var tema=cfg.tema||'b',nom=cfg.nombre;
  var saludo=saludoHora()+(nom?', '+esc(nom):'');
  /* Estilo único: fecha y saludo (la foto la pone js/alegria.js). Lo de debajo es de los estilos antiguos. */
  return '<div class="cab"><p class="marca">'+esc(hoy())+'</p><h1>'+saludo+'</h1></div>';
  if(tema==='b')return '<div class="cab">'+'<h1>'+saludo+'</h1><p>'+esc(hoy())+'</p>'+PAISAJE+'</div>';
  if(tema==='c')return '<div class="cab"><div class="logo">EL RINCÓN</div><p class="fecha">'+esc(hoy())+'</p><h1>'+saludoHora()+(nom?', <i>'+esc(nom)+'.</i>':'.')+'</h1></div>';
  if(tema==='d')return '<div class="cab"><h1>'+saludo+'</h1><p>'+esc(hoy())+'</p></div>';
  if(tema==='e')return '<div class="cab"><span class="rosa">'+icono('rosa',56)+'</span><span><b>Rosa</b><small>Su vecina de El Rincón</small></span></div>'+
    '<div class="globo">¡'+saludo+'! '+(new Date().getHours()>=21||new Date().getHours()<7?'🌙':'🌞')+'<br>¿Qué le apetece hacer?</div>';
  return '<div class="cab"><div><h1>'+saludo+'</h1><p>'+esc(hoy())+'</p></div><span class="planta">'+icono('planta',80)+'</span></div>';
};

/* ---------- Pantallas ---------- */
var P={};

/* Primera vez */
P.bienvenida=function(){
  return {sinVolver:true,html:
    '<h1>¡Hola! Esto es El Rincón</h1>'+
    '<p class="lee pregunta-grande"><b>¿Hay alguien a su lado ayudándole?</b></p>'+
    '<div class="eleccion">'+
      '<a class="btn" href="#acompanado"><span class="ico" aria-hidden="true">👥</span>Sí, alguien me ayuda</a>'+
      '<a class="btn" href="#solo"><span class="ico" aria-hidden="true">🙋</span>No, lo hago sin ayuda</a>'+
    '</div>'};
};
P.acompanado=function(){st.set('borrador',null);guardarBorrador(borrador());location.replace('#nombre');return null};
P.solo=function(){st.set('borrador',null);var b=borrador();b.solo=true;guardarBorrador(b);location.replace('#letra');return null};
P.apuntar=function(){st.set('borrador',null);var b=borrador();b.volverA='#llamar';guardarBorrador(b);location.replace('#personas');return null};
P.todo=function(){st.set('borrador',null);guardarBorrador(borrador());location.replace('#nombre');return null};
['nombre','gustos','personas','letra'].forEach(function(paso){
  P['cambiar-'+paso]=function(){st.set('borrador',null);var b=borrador();b.volverA='#familia';guardarBorrador(b);location.replace('#'+paso);return null};
});

/* Panel para la familia: primero un aviso, para que el abuelo no se pierda si lo toca sin querer */
var esAyudante=false;
P.familia=function(){
  cfg=st.get('cfg',cfg); /* siempre lo último guardado */
  if(!cfg){location.replace('#bienvenida');return null}
  if(!esAyudante)return {volver:'#inicio',html:
    '<div class="grande-ico" aria-hidden="true">🤝</div>'+
    '<h1 class="centro">Esta parte es para el familiar que le ayuda</h1>'+
    '<p class="centro">Aquí se prepara El Rincón a su medida.</p>'+
    '<div class="pila"><a class="btn pri ancho grande-btn" href="#inicio">← Volver al inicio</a>'+
    '<button type="button" class="btn ancho" id="soy">Soy el familiar que ayuda: entrar</button></div>',
    luego:function(){$('soy').onclick=function(){esAyudante=true;mostrar()}}};
  var o=function(h,ico,t,x){return '<a class="btn opcion" href="'+h+'"><span class="ico" aria-hidden="true">'+ico+'</span><span><b>'+t+'</b><small>'+x+'</small></span></a>'};
  var tema=TEMAS.filter(function(t){return t.id===(cfg.tema||'b')})[0];
  return {volver:'#inicio',html:
    '<h1>Panel para la familia</h1>'+
    '<p>Prepare El Rincón para '+(cfg.nombre?esc(cfg.nombre):'su familiar')+'. Toque lo que quiera cambiar.</p>'+
    '<div class="pila">'+
      o('#cambiar-nombre','✏️','Su nombre',cfg.nombre?esc(cfg.nombre):'Sin poner')+
      o('#cambiar-gustos','⭐','Los botones del inicio',cfg.gustos.map(function(g){return esc(SECCIONES[g].t)}).join(', '))+
      o('#cambiar-personas','📞','Su gente de confianza',cfg.personas.length?cfg.personas.map(function(p){return esc(p.n)}).join(', '):'Nadie todavía')+
      o('#cambiar-letra','🔠','Tamaño de la letra',(LETRAS.filter(function(l){return l.px===cfg.fs})[0]||LETRAS[1]).t)+
      o('#todo','🧭','Hacerlo todo paso a paso','Las 4 preguntas del principio')+
    '</div>'+
    '<div class="pila"><a class="btn pri ancho" href="#inicio">✓ Terminar y volver al inicio</a></div>'};
};

/* Paso 1: nombre */
P.nombre=function(){
  var b=borrador();
  return {volver:b.volverA||(cfg?'#familia':'#bienvenida'),html:
    etiquetaPaso(b,1)+
    '<h1>¿Quién va a usar este móvil?</h1>'+
    '<p class="nota-ayuda">👋 Si usted solo está ayudando, escriba el nombre de la persona a la que ayuda, <b>no el suyo</b>.</p>'+
    '<form id="f"><label for="n">Nombre de quien usa este móvil</label><input id="n" autocomplete="off" autocapitalize="words" value="'+esc(b.nombre)+'" placeholder="Por ejemplo: Carmen">'+
    '<p class="lee">Así le saludaremos al entrar:</p><div class="saludo-previo" id="prev"></div>'+
    '<div class="pila fija"><button class="pri ancho" type="submit">Seguir →</button></div></form>',
    luego:function(){
      var prev=function(){var n=$('n').value.trim().slice(0,30);$('prev').textContent=saludoHora()+(n?', '+n:'')};prev();
      $('n').oninput=prev;
      $('f').onsubmit=function(e){e.preventDefault();b.nombre=$('n').value.trim().slice(0,30);avanzar(b,'#gustos')};
    }};
};

/* Paso 2: qué le gusta (lo que sale en la pantalla de inicio) */
P.gustos=function(){
  var b=borrador();
  var pinta=function(){
    $('lista').innerHTML=ORDEN.map(function(id){var s=SECCIONES[id],on=b.gustos.indexOf(id)>=0;
      return '<button type="button" class="btn gusto" data-id="'+id+'" aria-pressed="'+on+'">'+icono(id,48)+esc(s.t)+'<span class="tic" aria-hidden="true">'+(on?'✓':'')+'</span></button>'}).join('');
  };
  return {volver:b.volverA||'#nombre',html:
    etiquetaPaso(b,2)+
    '<h1>¿Qué le gusta?</h1>'+
    '<p>Toque hasta '+MAX_INICIO+'. Saldrán en grande al entrar.</p>'+
    '<div class="gustos" id="lista"></div>'+
    '<div id="msg" aria-live="polite"></div>'+
    '<div class="pila fija"><button class="pri ancho" id="seguir" type="button">Seguir →</button></div>',
    luego:function(){
      pinta();
      $('lista').onclick=function(e){
        var el=e.target.closest('[data-id]');if(!el)return;var id=el.dataset.id,i=b.gustos.indexOf(id);
        $('msg').innerHTML='';
        if(i>=0)b.gustos.splice(i,1);
        else if(b.gustos.length>=MAX_INICIO){$('msg').innerHTML='<p class="aviso">Ya hay '+MAX_INICIO+'. Quite uno para poner otro.</p>';return}
        else b.gustos.push(id);
        guardarBorrador(b);pinta();
      };
      $('seguir').onclick=function(){
        if(!b.gustos.length){$('msg').innerHTML='<p class="aviso">Toque al menos uno.</p>';return}
        avanzar(b,'#personas');
      };
    }};
};

/* Paso 3: personas a las que llamar */
P.personas=function(){
  var b=borrador();
  if(!b.personas.length)b.personas.push({n:'',t:''});
  var pinta=function(){
    $('lista').innerHTML=b.personas.map(function(p,i){
      return '<div class="persona">'+
        '<label for="n'+i+'">Nombre</label><input id="n'+i+'" data-i="'+i+'" data-k="n" value="'+esc(p.n)+'" placeholder="Por ejemplo: mi hija Lucía" autocapitalize="words" autocomplete="off">'+
        '<label for="t'+i+'">Teléfono</label><input id="t'+i+'" data-i="'+i+'" data-k="t" value="'+esc(p.t)+'" inputmode="tel" type="tel" placeholder="600 000 000" autocomplete="off">'+
        (b.personas.length>1?'<button type="button" class="btn quitar" data-quitar="'+i+'">✕ Quitar a esta persona</button>':'')+
      '</div>'}).join('');
    $('mas').hidden=b.personas.length>=MAX_PERSONAS;
  };
  var terminar=function(){avanzar(b,'#letra')};
  return {volver:b.volverA||'#gustos',html:
    etiquetaPaso(b,3)+
    '<h1>Su gente de confianza</h1>'+
    '<p>Apunte a la familia o amigos con los que más habla. Saldrán con un botón grande para llamarles cuando quiera.</p>'+
    '<div id="lista"></div>'+
    '<div class="pila"><button type="button" class="btn ancho" id="mas">＋ Añadir otra persona</button></div>'+
    '<div id="msg" aria-live="polite"></div>'+
    '<div class="pila fija"><button class="pri ancho" id="seguir" type="button">Seguir →</button>'+
    '<button type="button" class="btn ancho" id="saltar">Ahora no</button></div>',
    luego:function(){
      pinta();
      $('lista').oninput=function(e){var el=e.target;if(el.dataset.i==null)return;b.personas[+el.dataset.i][el.dataset.k]=el.value;guardarBorrador(b)};
      $('lista').onclick=function(e){var q=e.target.closest('[data-quitar]');if(!q)return;b.personas.splice(+q.dataset.quitar,1);guardarBorrador(b);pinta()};
      $('mas').onclick=function(){b.personas.push({n:'',t:''});guardarBorrador(b);pinta();$('n'+(b.personas.length-1)).focus()};
      $('seguir').onclick=function(){
        var malos=[];
        b.personas=b.personas.map(function(p){return {n:p.n.trim().slice(0,30),t:p.t.trim()}}).filter(function(p){return p.n||p.t});
        b.personas.forEach(function(p){if(!p.n||!telefonoValido(p.t))malos.push(p.n||p.t)});
        if(malos.length){
          if(!b.personas.length)b.personas.push({n:'',t:''});
          pinta();
          $('msg').innerHTML='<p class="aviso">Falta el nombre o el teléfono no está completo: '+esc(malos.join(', '))+'.</p>';return;
        }
        terminar();
      };
      $('saltar').onclick=function(){b.personas=b.personas.filter(function(p){return p.n.trim()&&telefonoValido(p.t)});terminar()};
    }};
};

/* Paso 4 (o único paso si está solo): tamaño de letra */
P.letra=function(){
  var b=borrador();
  var pinta=function(){
    $('lista').innerHTML=LETRAS.map(function(l){
      return '<button type="button" class="btn letra" data-px="'+l.px+'" aria-pressed="'+(b.fs===l.px)+'" style="font-size:'+l.px+'px">'+esc(l.t)+'</button>'}).join('');
  };
  return {volver:b.volverA||(b.solo?'#bienvenida':'#personas'),html:
    (b.solo?'':etiquetaPaso(b,4))+
    '<h1>¿Lee bien esta letra?</h1>'+
    '<p>Toque el tamaño que vea mejor.</p>'+
    '<div class="letras" id="lista"></div>'+
    '<div class="pila fija"><button class="pri ancho" id="listo" type="button">'+(b.solo||b.volverA?'Así está bien ✓':'Terminar ✓')+'</button></div>',
    luego:function(){
      pinta();
      $('lista').onclick=function(e){var el=e.target.closest('[data-px]');if(!el)return;b.fs=+el.dataset.px;ponerLetra(b.fs);guardarBorrador(b);pinta()};
      $('listo').onclick=function(){
        if(b.solo){delete b.solo;b.tema='b';guardar(b);st.set('borrador',null);location.hash='#inicio'}
        /* Ya no hay paso de estilo (un solo estilo para todos): la letra es el último paso */
        else if(b.volverA)avanzar(b);
        else{guardar(b);st.set('borrador',null);location.hash='#inicio'}
      };
    }};
};

/* Paso 5: elegir estilo (solo si está acompañado) */
P.estilo=function(){
  var b=borrador();if(!b.tema)b.tema='b';
  var pinta=function(){
    $('lista').innerHTML=TEMAS.map(function(t){
      return '<button type="button" class="btn estilo" data-t="'+t.id+'" aria-pressed="'+(b.tema===t.id)+'"><img src="img/temas/'+t.id+'.jpg" alt="" width="120" height="196" loading="lazy"><span><b>'+esc(t.t)+'</b><small>'+esc(t.x)+'</small></span></button>'}).join('');
  };
  return {volver:b.volverA||'#letra',html:
    etiquetaPaso(b,5)+
    '<h1>¿Qué estilo le gusta más?</h1>'+
    '<p>Toque uno para verlo. Se puede cambiar cuando quiera.</p>'+
    '<div class="estilos" id="lista"></div>'+
    '<div class="pila fija"><button class="pri ancho" id="listo" type="button">Así me gusta ✓</button></div>',
    luego:function(){
      pinta();
      $('lista').onclick=function(e){var el=e.target.closest('[data-t]');if(!el)return;b.tema=el.dataset.t;ponerTema(b.tema);guardarBorrador(b);pinta()};
      $('listo').onclick=function(){
        if(b.volverA)avanzar(b);
        else{guardar(b);st.set('borrador',null);location.hash='#inicio'}
      };
    }};
};

/* Cosas pequeñas que otras partes añaden al inicio (mensaje del nieto, el tiempo, la planta…) */
var EXTRAS=[];
var extrasInicio=function(){return EXTRAS.map(function(f){try{return f()||''}catch(e){return ''}}).join('')};

/* Pantalla de inicio */
P.inicio=function(){
  if(!cfg){location.replace('#bienvenida');return null}
  var quedan=ORDEN.filter(function(id){return cfg.gustos.indexOf(id)<0});
  var ex={urgente:'',resto:''};EXTRAS.forEach(function(f){var h='';try{h=f()||''}catch(e){}if(h.indexOf('aviso-inicio')>=0)ex.urgente+=h;else ex.resto+=h});
  return {sinVolver:true,html:
    /* Saludo con foto, lo urgente (pastillas y citas), las 4 fichas, «Más cosas» y lo demás */
    '<div class="inicio">'+cabecera()+
    (ex.urgente?'<div class="extras urgente">'+ex.urgente+'</div>':'')+
    '<nav class="grandes" aria-label="Lo que puede hacer">'+cfg.gustos.map(botonSeccion).join('')+'</nav></div>'+
    (quedan.length?'<a class="btn mas" href="#mas"><span>Más cosas</span><svg class="flecha" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></a>':'')+
    (ex.resto?'<div class="extras">'+ex.resto+'</div>':'')+
    '<a class="familia" href="#familia">¿Le ayuda un familiar? Que toque aquí</a>'};
};

/* Más cosas: lo que no está en la pantalla de inicio */
P.mas=function(){
  if(!cfg){location.replace('#bienvenida');return null}
  var quedan=ORDEN.filter(function(id){return cfg.gustos.indexOf(id)<0});
  return {volver:'#inicio',html:
    '<h1>Más cosas</h1>'+
    '<div class="inicio mas-cosas"><nav class="grandes" style="margin-top:18px">'+quedan.map(botonSeccion).join('')+'</nav></div>'};
};

/* Llamar */
P.llamar=function(){
  if(!cfg){location.replace('#bienvenida');return null}
  if(!cfg.personas.length){
    return {volver:'#inicio',html:
      '<h1>Llamar</h1>'+
      '<p>Apunte aquí a la persona que más llama. Saldrá con un botón grande.</p>'+
      '<form id="f" class="persona">'+
        '<label for="n">Nombre</label><input id="n" autocapitalize="words" autocomplete="off" placeholder="Por ejemplo: mi hija Lucía">'+
        '<label for="t">Teléfono</label><input id="t" inputmode="tel" type="tel" autocomplete="off" placeholder="600 000 000">'+
        '<div id="msg" aria-live="polite"></div>'+
        '<div class="pila"><button class="pri ancho" type="submit">✓ Guardar</button></div>'+
      '</form>'+
      '<p class="lee">Si le cuesta, pida ayuda a un familiar.</p>'+
      '<a class="emergencia" href="tel:112"><span class="bola" aria-hidden="true"><svg class="glifo" viewBox="0 0 24 24"><use href="#g-llamar" xlink:href="#g-llamar"/></svg></span><span><b>Emergencias: 112</b><small>Solo si es urgente de verdad</small></span></a>',
      luego:function(){
        $('f').onsubmit=function(e){
          e.preventDefault();
          var n=$('n').value.trim().slice(0,30),t=$('t').value.trim();
          if(!n){$('msg').innerHTML='<p class="aviso">Escriba el nombre.</p>';$('n').focus();return}
          if(!telefonoValido(t)){$('msg').innerHTML='<p class="aviso">Al teléfono le faltan números. Son 9.</p>';$('t').focus();return}
          cfg.personas.push({n:n,t:t});guardar(cfg);mostrar();
        };
      }};
  }
  var movil=function(t){var d=soloNumeros(t).replace(/^34(\d{9})$/,'$1');return /^[67]\d{8}$/.test(d)};
  return {volver:'#inicio',html:
    '<h1>¿A quién llama?</h1>'+
    '<div class="llamadas">'+cfg.personas.map(function(p){
      return '<div class="llamada-fila"><a class="llamada" href="'+esc(enlaceLlamada(p.t))+'" aria-label="Llamar a '+esc(p.n)+'">'+(p.foto?'<img class="inicial foto" src="'+p.foto+'" alt="">':'<span class="inicial" aria-hidden="true">'+esc(p.n.charAt(0).toUpperCase())+'</span>')+'<span>'+esc(p.n)+'<small class="numero">'+esc(bonito(p.t))+'</small></span></a>'+
        (movil(p.t)?'<a class="wa-mini" target="_blank" rel="noopener" href="'+esc(R.whatsapp('',p.t))+'" aria-label="Escribir a '+esc(p.n)+' por WhatsApp"><span class="bola" aria-hidden="true"><svg class="glifo" viewBox="0 0 24 24"><use href="#g-whatsapp" xlink:href="#g-whatsapp"/></svg></span><small>WhatsApp</small></a>':'')+'</div>'}).join('')+
    '</div>'+
    '<a class="emergencia" href="tel:112"><span class="bola" aria-hidden="true"><svg class="glifo" viewBox="0 0 24 24"><use href="#g-llamar" xlink:href="#g-llamar"/></svg></span><span><b>Emergencias: 112</b><small>Solo si es urgente de verdad</small></span></a>'};
};

/* ¿Es un engaño? Un solo paso: pegar el mensaje y mirar */
var RESULTADO={
  rojo:    {luz:'🔴',t:'¡Cuidado! Parece un engaño',   x:'No conteste, no pulse nada y no dé ningún dato.'},
  amarillo:{luz:'🟡',t:'Tenga cuidado',                x:'Tiene cosas raras. No pulse nada y pregunte antes.'},
  verde:   {luz:'🟢',t:'No vemos señales de engaño',   x:'Pero si le pide dinero o datos, pregunte antes.'}
};
var ultimo={texto:'',remitente:''};
P.engano=function(){
  var puedePegar=!!(navigator.clipboard&&navigator.clipboard.readText);
  return {volver:'#inicio',html:
    '<h1>¿Este mensaje es un timo?</h1>'+
    /* Un solo camino claro: pegar el mensaje y tocar «Comprobar». La foto queda como otra opción, abajo. */
    '<label for="m" class="lee"><b>Pegue aquí el mensaje</b></label>'+
    '<p class="suave">Mantenga el dedo en el cuadro blanco y toque «Pegar».</p>'+
    '<textarea id="m">'+esc(ultimo.texto)+'</textarea>'+
    (puedePegar?'<button type="button" class="btn ancho" id="pegar">📋 Pegar lo que he copiado</button>':'')+
    '<div id="msg" aria-live="polite"></div>'+
    '<label for="r">¿Quién se lo manda? <span class="suave">(si lo sabe)</span></label>'+
    '<input id="r" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Correo o teléfono" value="'+esc(ultimo.remitente)+'">'+
    '<div class="pila"><button type="button" class="pri ancho grande-btn" id="mirar">🔍 Comprobar</button></div>'+
    '<p class="suave" style="margin-top:24px">¿Tiene una foto del mensaje?</p>'+
    '<label class="btn ancho" id="foto-l">📷 Usar una foto<input type="file" accept="image/*" id="foto" hidden></label>'+
    '<p class="suave">El mensaje no se envía a ningún sitio.</p>',
    luego:function(){
      if(puedePegar)$('pegar').onclick=function(){
        navigator.clipboard.readText().then(function(t){
          if(t&&t.trim()){$('m').value=t;$('msg').innerHTML=''}
          else $('msg').innerHTML='<p class="aviso">No hay nada copiado. Copie antes el mensaje.</p>';
        }).catch(function(){$('msg').innerHTML='<p class="aviso">Mantenga el dedo en el cuadro blanco y toque «Pegar».</p>'});
      };
      $('foto').onchange=function(){
        var f=this.files&&this.files[0];if(!f)return;
        $('msg').innerHTML='<p class="bien">📷 Leyendo la foto… La primera vez tarda un poco.</p>';
        var leer=function(){window.Tesseract.recognize(f,'spa').then(function(r){
          var t=(r&&r.data&&r.data.text||'').replace(/\n{2,}/g,'\n').trim();
          if(t.length<4){$('msg').innerHTML='<p class="aviso">No hemos podido leer la foto. Pruebe a copiar el mensaje.</p>';return}
          $('m').value=t;$('msg').innerHTML='<p class="bien">✅ Hemos leído la foto. Mire que esté bien y toque «Comprobar».</p>';
        }).catch(function(){$('msg').innerHTML='<p class="aviso">No hemos podido leer la foto. Pruebe a copiar el mensaje.</p>'})};
        if(window.Tesseract)leer();
        else{var sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';sc.onload=leer;
          sc.onerror=function(){$('msg').innerHTML='<p class="aviso">Ahora no se puede leer la foto. Compruebe que tiene internet.</p>'};document.head.appendChild(sc)}
      };
      $('mirar').onclick=function(){
        ultimo={texto:$('m').value.trim(),remitente:$('r').value.trim()};
        if(!ultimo.texto&&!ultimo.remitente){$('msg').innerHTML='<p class="aviso">Primero pegue el mensaje.</p>';return}
        location.hash='#resultado';
      };
    }};
};
/* Segunda opinión con inteligencia artificial (opcional, solo si hay portero en datos/ia.js) */
var IA_MAX_DIA=5;
var iaQuedan=function(){var u=st.get('iaDia',{});return u.d===hoyK()?IA_MAX_DIA-u.n:IA_MAX_DIA};
var iaHtml=function(){
  var r=ultimo.ia;
  if(!r)return '<button type="button" class="btn ancho" data-ia="preguntar">🤖 Pedir otra opinión a la inteligencia artificial</button>';
  if(r==='confirmar')return '<p class="lee">El mensaje se enviará a Google para que su inteligencia artificial lo revise.</p>'+
    '<p class="nota-ayuda">No lo envíe si lleva contraseñas, códigos o datos de su banco.</p>'+
    '<div class="dos"><button type="button" class="btn pri" data-ia="enviar">Sí, enviar</button><button type="button" class="btn" data-ia="no">No</button></div>';
  if(r==='pensando')return '<p class="lee centro">🤖 Pensando… <span class="ia-puntos" aria-hidden="true"></span></p>';
  if(r.error)return '<p class="lee">🤖 '+esc(r.error)+'</p>';
  var cab={timo:'🔴 La inteligencia artificial cree que es un timo',dudoso:'🟡 La inteligencia artificial tiene dudas',normal:'🤖 La inteligencia artificial no ve señales claras de timo'}[r.veredicto];
  return '<div class="ia-opinion '+r.veredicto+'"><b>'+cab+'</b>'+
    (r.explicacion?'<p>'+esc(r.explicacion)+'</p>':'')+(r.consejo?'<p><b>'+esc(r.consejo)+'</b></p>':'')+
    (r.veredicto==='normal'?'<p>Aun así, si le piden dinero, códigos o datos, pregunte antes a su familia.</p>':'')+
    '<p class="suave">La inteligencia artificial también se equivoca. Ante la duda, pregunte.</p></div>';
};
var iaPinta=function(){if($('ia'))$('ia').innerHTML=iaHtml()};
var iaClic=function(e){
  var b=e.target.closest('[data-ia]');if(!b)return;var q=b.dataset.ia;
  if(q==='no'){ultimo.ia=null;iaPinta();return}
  if(q==='preguntar'){
    if(iaQuedan()<=0){ultimo.ia={error:'Por hoy ya no quedan más consultas. Mañana podrá volver a preguntar.'};iaPinta();return}
    ultimo.ia='confirmar';iaPinta();return;
  }
  if(q!=='enviar')return;
  ultimo.ia='pensando';iaPinta();
  var u=st.get('iaDia',{});if(u.d!==hoyK())u={d:hoyK(),n:0};u.n++;st.set('iaDia',u);
  var mio=ultimo,fallo=function(t){mio.ia={error:t};if(ultimo===mio)iaPinta()};
  var cuerpo=JSON.stringify({texto:ultimo.texto,remitente:ultimo.remitente||''});
  var ctl=window.AbortController?new AbortController():null;var reloj=setTimeout(function(){if(ctl)ctl.abort()},25000);
  fetch(window.RINCON_IA,{method:'POST',headers:{'Content-Type':'application/json'},body:cuerpo,signal:ctl?ctl.signal:undefined})
    .then(function(r){return r.json().then(function(d){return {ok:r.ok,d:d}})})
    .then(function(x){
      clearTimeout(reloj);
      if(x.ok&&x.d&&x.d.veredicto){mio.ia=x.d;if(ultimo===mio)iaPinta();return}
      fallo(x.d&&x.d.error==='limite'?'Hoy ya ha preguntado mucha gente. Pruebe mañana y, mientras, fíese del resultado de arriba.':'Ahora no ha podido contestar. Fíese del resultado de arriba y, ante la duda, pregunte.');
    })
    .catch(function(){clearTimeout(reloj);fallo('Ahora no ha podido contestar. Compruebe que tiene internet y, ante la duda, pregunte.')});
};
P.resultado=function(){
  if(!ultimo.texto&&!ultimo.remitente){location.replace('#engano');return null}
  var pinta=function(enInternet){
    var personas=(cfg&&cfg.personas)||[];
    var a=RinconEngano.analizar(ultimo.texto,ultimo.remitente,{dominio:enInternet,personas:personas});
    var r=RESULTADO[a.color];
    var p1=personas[0];
    var llamar=personas.length===1?'<a class="llamada" href="'+esc(enlaceLlamada(p1.t))+'"><span class="inicial" aria-hidden="true"><svg class="glifo" viewBox="0 0 24 24"><use href="#g-llamar" xlink:href="#g-llamar"/></svg></span><span>Llamar a '+esc(p1.n)+'</span></a>'
      :personas.length>1?'<a class="llamada" href="#llamar"><span class="inicial" aria-hidden="true"><svg class="glifo" viewBox="0 0 24 24"><use href="#g-llamar" xlink:href="#g-llamar"/></svg></span><span>Llamar a mi gente</span></a>'
      :'<p class="lee"><b>Pregunte a alguien de confianza antes de hacer nada.</b></p>';
    var wa=p1?'<a class="btn ancho" target="_blank" rel="noopener" href="'+esc('https://wa.me/'+soloNumeros(p1.t).replace(/^(\d{9})$/,'34$1')+'?text='+encodeURIComponent('¿Esto es un engaño? Me ha llegado este mensaje'+(ultimo.remitente?' de '+ultimo.remitente:'')+':\n\n'+ultimo.texto.slice(0,700)))+'">📲 Mandárselo a '+esc(p1.n)+' por WhatsApp</a>':'';
    app.innerHTML=
      '<div class="semaforo '+a.color+'" role="status"><div class="luz" aria-hidden="true">'+r.luz+'</div><h1>'+r.t+'</h1>'+(a.tipo?'<p class="tipo">Parece '+esc(a.tipo)+'.</p>':'')+'<p>'+esc(a.consejo||r.x)+'</p></div>'+
      '<div class="pila">'+llamar+wa+'</div>'+
      '<details class="porque por-que"><summary><span class="bola" aria-hidden="true"><svg class="glifo" viewBox="0 0 24 24"><use href="#g-lupa" xlink:href="#g-lupa"/></svg></span><span>¿Por qué?</span></summary>'+
        (a.motivos.length?'<ul>'+a.motivos.map(function(m){return '<li>'+esc(m)+'</li>'}).join('')+'</ul>':'<p>No hemos encontrado las señales típicas de un engaño.</p>')+
        (a.datos.length?'<p><b>Además:</b></p><ul>'+a.datos.map(function(m){return '<li>'+esc(m)+'</li>'}).join('')+'</ul>':'')+
      '</details>'+
      (window.RINCON_IA?'<div id="ia" class="ia-caja" aria-live="polite">'+iaHtml()+'</div>':'')+
      (a.color!=='verde'?'<a class="btn ancho ayuda017" href="tel:017"><span class="bola" aria-hidden="true"><svg class="glifo" viewBox="0 0 24 24"><use href="#g-llamar" xlink:href="#g-llamar"/></svg></span><span>Llamar al 017<small>Ayuda gratis contra engaños por internet</small></span></a>':'')+
      '<p class="suave">Esto le orienta, pero no es seguro al cien por cien. Ante la duda, pregunte.</p>'+
      '<div class="pila"><a class="btn ancho" href="#engano" id="otro">🔄 Mirar otro mensaje</a></div>';
    $('otro').onclick=function(){ultimo={texto:'',remitente:'',ia:null}};
    if($('ia'))$('ia').onclick=iaClic;
    return a;
  };
  return {volver:'#engano',html:'',luego:function(){
    var a=pinta();
    /* Si hay una dirección de correo, miramos en internet si existe (solo se envía lo que va detrás de la @) */
    if(a.dominio)RinconEngano.comprobarDominio(a.dominio).then(function(res){
      if((res==='no-existe'||res==='sin-correo')&&location.hash==='#resultado')pinta(res);
    });
  }};
};

/* ---------- Estrellas y racha (comunes a juegos y lecciones) ---------- */
var ganar=function(n){st.set('estrellas',st.get('estrellas',0)+n);return st.get('estrellas',0)};
var marcarDia=function(){
  var r=st.get('racha',{n:0,dia:''}),h=hoyK();
  if(r.dia!==h){r.n=(r.dia===ayerK()?r.n:0)+1;r.dia=h;st.set('racha',r)}
  return r.n;
};
var rachaGeneral=function(){var r=st.get('racha',{n:0,dia:''});return (r.dia===hoyK()||r.dia===ayerK())?r.n:0};

/* ---------- Aprender el móvil (estilo Duolingo) ----------
   Progreso guardado en rincon.aprender: {movil, test, hechas:{id:'hecha'|'sabida'}, racha:{n,dia}}
   y las estrellas en rincon.estrellas (se compartirán con los juegos). */
var CAMINO=(window.RINCON&&RINCON.camino)||[];
var TEST=(window.RINCON&&RINCON.testMovil)||[];
var progreso=function(){var a=st.get('aprender',{});a.hechas=a.hechas||{};a.racha=a.racha||{n:0,dia:''};return a};
var guardarProgreso=function(a){st.set('aprender',a)};
var diaDe=function(d){return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
var hoyK=function(){return diaDe(new Date())};
var ayerK=function(){var d=new Date();d.setDate(d.getDate()-1);return diaDe(d)};
var rachaActual=function(a){return (a.racha.dia===hoyK()||a.racha.dia===ayerK())?a.racha.n:0};
var lecciones=function(){var l=[];CAMINO.forEach(function(n,ni){if(!n.pronto)n.lecciones.forEach(function(x){x.nivel=ni;l.push(x)})});return l};
var siguiente=function(a){var l=lecciones();for(var i=0;i<l.length;i++)if(!a.hechas[l[i].id])return l[i];return null};
var pasosDe=function(lec,a){return lec.pasos||lec[a.movil==='iphone'?'iphone':'android']||[]};
var nombreTrato=function(){return cfg&&cfg.nombre?', '+esc(cfg.nombre):''};

P.aprender=function(){
  var a=progreso();
  if(!a.movil){location.replace('#aprender-movil');return null}
  if(!a.test){location.replace('#aprender-test');return null}
  var sig=siguiente(a),racha=rachaActual(a),estrellas=st.get('estrellas',0);
  var hoyHecha=a.racha.dia===hoyK();
  var idSig=sig?sig.id:null,bloqueada=false,cont=0;
  var camino=CAMINO.map(function(n){
    var cab='<h2 class="nivel"><span aria-hidden="true">'+n.ico+'</span> '+esc(n.t)+(n.pronto?' <small>Muy pronto</small>':'')+'</h2>';
    var nodos=n.lecciones.map(function(l){
      var pos=['0%','18%','32%','18%'][cont++%4],estado;
      if(n.pronto)estado='pronto';
      else if(a.hechas[l.id])estado=a.hechas[l.id];
      else if(l.id===idSig){estado='actual';bloqueada=true}
      else estado='cerrada';
      var ico=estado==='hecha'||estado==='sabida'?'✓':estado==='actual'?l.ico:'🔒';
      return '<button type="button" class="nodo '+estado+'" style="margin-left:'+pos+'" data-l="'+(l.id||'')+'" data-e="'+estado+'"><span class="bola" aria-hidden="true">'+ico+'</span><span class="nt">'+esc(l.t)+(estado==='actual'?'<small>¡Empiece aquí!</small>':estado==='sabida'?'<small>Ya lo sabe</small>':'')+'</span></button>';
    }).join('');
    return '<section class="tramo'+(n.pronto?' pronto-tramo':'')+'">'+cab+'<div class="nodos">'+nodos+'</div></section>';
  }).join('');
  return {volver:'#inicio',html:
    '<h1>Clases del móvil</h1>'+
    (estrellas>0||racha>0?'<div class="marcador">'+(estrellas>0?'<span>⭐ '+estrellas+' estrellas</span>':'')+(racha>0?'<span>📅 '+racha+' '+(racha===1?'día seguido':'días seguidos')+'</span>':'')+'</div>':'')+
    (sig?'<div class="hoy-tarjeta"><p class="lee">'+(hoyHecha?'¡Hoy ya ha aprendido algo! ¿Una más?':'Su lección de hoy:')+'</p><h2><span aria-hidden="true">'+sig.ico+'</span> '+esc(sig.t)+'</h2><button type="button" class="pri ancho grande-btn" data-empezar="'+sig.id+'">Empezar →</button></div>'
        :'<div class="hoy-tarjeta"><h2>🏆 ¡Ha terminado todas las lecciones!</h2><p>Muy pronto habrá más.</p></div>')+
    '<div id="msg" aria-live="polite"></div>'+
    '<div class="camino">'+camino+'</div>'+
    '<div class="pila"><a class="btn ancho suave-btn" href="#aprender-movil">📱 Cambiar de móvil (ahora: '+(a.movil==='iphone'?'iPhone':'Android')+')</a>'+
    '<a class="btn ancho suave-btn" href="#aprender-test">🔁 Repetir las preguntas del principio</a></div>',
    luego:function(){
      app.onclick=function(e){
        var em=e.target.closest('[data-empezar]');if(em){abrirLeccion(em.dataset.empezar);return}
        var n=e.target.closest('.nodo');if(!n)return;
        var est=n.dataset.e;
        if(est==='cerrada'){$('msg').innerHTML='<p class="aviso">🔒 Esta lección se abre al terminar la anterior.</p>';return}
        if(est==='pronto'){$('msg').innerHTML='<p class="aviso">Estas lecciones llegan muy pronto.</p>';return}
        abrirLeccion(n.dataset.l);
      };
    }};
};

/* ¿Qué móvil tiene? */
P['aprender-movil']=function(){
  return {volver:'#aprender',html:
    '<h1>Dele la vuelta a su móvil</h1>'+
    '<p class="lee">¿Tiene una manzana dibujada detrás?</p>'+
    '<div class="eleccion">'+
      '<button type="button" class="btn movil" data-m="iphone"><span class="ico" aria-hidden="true">🍎</span><span><b>Sí, tiene una manzana</b></span></button>'+
      '<button type="button" class="btn movil" data-m="android"><span class="ico" aria-hidden="true">📱</span><span><b>No, no tiene manzana</b></span></button>'+
    '</div><div id="msg" aria-live="polite"></div>',
    luego:function(){
      app.onclick=function(e){
        var b=e.target.closest('[data-m]');
        if(b){var a=progreso();a.movil=b.dataset.m;guardarProgreso(a);location.hash='#aprender';return}
      };
    }};
};

/* Las preguntas del principio, una por pantalla */
var respuestasTest=[];
P['aprender-test']=function(){respuestasTest=[];location.replace('#pregunta');return null};
P.pregunta=function(){
  var i=respuestasTest.length;
  if(i>=TEST.length){
    var a=progreso();
    Object.keys(a.hechas).forEach(function(k){if(a.hechas[k]==='sabida')delete a.hechas[k]});
    var sabe=0;
    TEST.forEach(function(q,j){if(respuestasTest[j]){sabe++;q.sabe.forEach(function(id){if(!a.hechas[id])a.hechas[id]='sabida'})}});
    a.test=true;guardarProgreso(a);
    var sig=siguiente(a);
    return {volver:'#aprender',html:
      '<div class="fiesta"><div class="grande-ico" aria-hidden="true">🎉</div>'+
      '<h1>¡Muy bien'+nombreTrato()+'!</h1>'+
      '<p>'+(sabe?'Ya sabe hacer '+sabe+(sabe===1?' cosa':' cosas')+' de la lista. Esas las hemos marcado.':'Empezamos desde el principio, poco a poco.')+'</p>'+
      (sig?'<p>Su primera lección: <b>'+esc(sig.t)+'</b></p>':'')+'</div>'+
      '<div class="pila"><a class="btn pri ancho grande-btn" href="#aprender">Ver mi camino →</a></div>'};
  }
  var q=TEST[i];
  return {volver:i?'#pregunta':'#aprender',html:
    '<p class="paso">Pregunta '+(i+1)+' de '+TEST.length+'</p>'+
    '<div class="barra-progreso"><span style="width:'+Math.round(i/TEST.length*100)+'%"></span></div>'+
    '<div class="grande-ico" aria-hidden="true">'+q.ico+'</div>'+
    '<h1 class="centro">'+esc(q.q)+'</h1>'+
    '<div class="pila"><button type="button" class="pri ancho grande-btn" data-r="1">👍 Sí, sé hacerlo</button>'+
    '<button type="button" class="btn ancho grande-btn" data-r="0">🙋 No, todavía no</button></div>',
    luego:function(){
      app.onclick=function(e){var b=e.target.closest('[data-r]');if(!b)return;respuestasTest.push(b.dataset.r==='1');mostrar()};
      $('volver').onclick=function(e){if(respuestasTest.length){e.preventDefault();respuestasTest.pop();mostrar()}};
    }};
};

/* Una lección: un paso por pantalla, luego «pruébelo usted» */
var leccion={id:null,paso:0};
var abrirLeccion=function(id){leccion={id:id,paso:0};if(location.hash==='#leccion')mostrar();else location.hash='#leccion'};
var buscarLeccion=function(id){return lecciones().filter(function(l){return l.id===id})[0]};
P.leccion=function(){
  var lec=buscarLeccion(leccion.id);
  if(!lec){location.replace('#aprender');return null}
  var a=progreso(),pasos=pasosDe(lec,a),total=pasos.length+1,i=leccion.paso;
  var barra='<div class="barra-progreso"><span style="width:'+Math.round(i/total*100)+'%"></span></div>';
  if(i<pasos.length){
    return {volver:'#aprender',html:barra+
      '<p class="paso">'+esc(lec.t)+' · Paso '+(i+1)+' de '+pasos.length+'</p>'+
      '<div class="grande-ico" aria-hidden="true">'+lec.ico+'</div>'+
      '<h2 class="paso-texto">'+esc(pasos[i])+'</h2>'+
      '<div class="pila"><button type="button" class="pri ancho grande-btn" id="sig">Siguiente →</button>'+
      (i?'<button type="button" class="btn ancho" id="ant">← Paso anterior</button>':'')+'</div>',
      luego:function(){
        $('sig').onclick=function(){leccion.paso++;mostrar()};
        if($('ant'))$('ant').onclick=function(){leccion.paso--;mostrar()};
      }};
  }
  var p1=cfg&&cfg.personas&&cfg.personas[0];
  return {volver:'#aprender',html:barra+
    '<div class="grande-ico" aria-hidden="true">✋</div>'+
    '<h1 class="centro">Ahora pruébelo usted en su móvil</h1>'+
    '<p class="centro lee"><b>'+esc(lec.probar)+'</b></p>'+
    '<p class="centro suave">Cuando termine, vuelva aquí.</p>'+
    '<h2 class="centro" style="margin-top:20px">¿Lo ha conseguido?</h2>'+
    '<div class="pila"><button type="button" class="pri ancho grande-btn" id="si">✅ Sí, lo he conseguido</button>'+
    '<button type="button" class="btn ancho grande-btn" id="ayuda">🙋 Necesito ayuda</button>'+
    '<button type="button" class="btn ancho" id="otra">🔁 Ver los pasos otra vez</button></div>'+
    '<div id="ayuda-caja" hidden><div class="hoy-tarjeta"><p class="lee"><b>No pasa nada.</b> Aprender lleva su tiempo.</p>'+
      (p1?'<a class="llamada" href="'+esc(enlaceLlamada(p1.t))+'"><span class="inicial" aria-hidden="true"><svg class="glifo" viewBox="0 0 24 24"><use href="#g-llamar" xlink:href="#g-llamar"/></svg></span><span>Pedir ayuda a '+esc(p1.n)+'</span></a>':'<p>Pida a alguien de su familia que le eche una mano.</p>')+
    '</div></div>',
    luego:function(){
      $('si').onclick=function(){terminarLeccion(lec)};
      $('ayuda').onclick=function(){$('ayuda-caja').hidden=false;$('ayuda-caja').scrollIntoView({behavior:'smooth'})};
      $('otra').onclick=function(){leccion.paso=0;mostrar()};
    }};
};
var ultimaTerminada=null;
var terminarLeccion=function(lec){
  var a=progreso(),nueva=a.hechas[lec.id]!=='hecha';
  a.hechas[lec.id]='hecha';
  var hoy=hoyK();
  if(a.racha.dia!==hoy){a.racha.n=(a.racha.dia===ayerK()?a.racha.n:0)+1;a.racha.dia=hoy}
  guardarProgreso(a);
  if(nueva)ganar(3);
  marcarDia();
  ultimaTerminada={lec:lec,nueva:nueva};
  location.hash='#bien';
};
P.bien=function(){
  if(!ultimaTerminada){location.replace('#aprender');return null}
  var a=progreso(),sig=siguiente(a),r=rachaActual(a);
  return {volver:'#aprender',html:
    '<div class="fiesta"><div class="estrellas-fiesta" aria-hidden="true"><span>⭐</span><span>⭐</span><span>⭐</span></div>'+
    '<h1>¡Muy bien'+nombreTrato()+'!</h1>'+
    '<p>'+(ultimaTerminada.nueva?'Ha ganado 3 estrellas.':'Ha repasado la lección.')+' Ya tiene '+st.get('estrellas',0)+' ⭐</p>'+
    '<p>📅 '+(r===1?'¡Primer día aprendiendo!':r+' días seguidos aprendiendo. ¡Siga así!')+'</p></div>'+
    '<div class="pila">'+(sig?'<button type="button" class="pri ancho grande-btn" id="seguir">Siguiente lección: '+esc(sig.t)+' →</button>':'')+
    '<a class="btn ancho" href="#aprender">Ver mi camino</a><a class="btn ancho" href="#inicio">Volver al inicio</a></div>',
    luego:function(){if($('seguir'))$('seguir').onclick=function(){abrirLeccion(sig.id)}}};
};

/* ---------- Navegación ---------- */
var SEC_DE={noticias:'ciruela',noticia:'ciruela',engano:'miel',resultado:'miel',aprender:'azul','aprender-movil':'azul',pregunta:'azul',leccion:'azul',bien:'azul'};
var mostrar=function(){
  callar();
  var id=location.hash.slice(1).split(/[=?&]/)[0]||'inicio';
  if(!P[id])id='inicio';
  if(id!=='estilo')ponerTema(cfg&&cfg.tema);
  /* Cada pantalla de dentro lleva el color de su ficha del inicio (css/papel.css, «Pantallas de dentro») */
  if(SEC_DE[id])document.documentElement.dataset.sec=SEC_DE[id];else delete document.documentElement.dataset.sec;
  if(id==='inicio')esAyudante=false;
  var v=P[id]();
  if(!v)return; /* la pantalla ha mandado a otra */
  app.onclick=null;$('volver').onclick=null;
  app.innerHTML=v.html;
  app.classList.remove('entra');void app.offsetWidth;app.classList.add('entra'); /* fundido corto al cambiar de pantalla */
  var volver=$('volver');
  volver.classList.toggle('si',!v.sinVolver);
  volver.href=v.volver||'#inicio';
  if(v.luego)v.luego();
  window.scrollTo(0,0);
  if(cfg&&cfg.vozAuto&&hayVoz)setTimeout(leerPantalla,350);
};
window.addEventListener('hashchange',mostrar);
(function(){
  var q=new URLSearchParams(location.search),t=[q.get('title'),q.get('text'),q.get('url')].filter(Boolean).join('\n').trim();
  if(t){ultimo={texto:t.slice(0,4000),remitente:''};history.replaceState(null,'',location.pathname+'#resultado')}
})();

/* Lo que comparten las otras partes de El Rincón (juegos, prácticas, día a día, familia) */
window.R={P:P,st:st,esc:esc,$:$,app:app,icono:icono,decir:decir,callar:callar,mostrar:mostrar,
  cfg:function(){return cfg},guardar:guardar,ganar:ganar,marcarDia:marcarDia,racha:rachaGeneral,
  hoyK:hoyK,ayerK:ayerK,enlaceLlamada:enlaceLlamada,soloNumeros:soloNumeros,bonito:bonito,
  SECCIONES:SECCIONES,ORDEN:ORDEN,EXTRAS:EXTRAS,progreso:progreso,abrirLeccion:abrirLeccion,
  leccion:function(){return leccion},buscarLeccion:buscarLeccion,pasosDe:pasosDe,terminarLeccion:terminarLeccion,
  vozAuto:function(){return !!(cfg&&cfg.vozAuto)},esAyudante:function(){return esAyudante},
  WEB:'https://manuelremirezsanchez.github.io/el-rincon/',
  whatsapp:function(texto,tel){var d=tel?soloNumeros(tel).replace(/^(\d{9})$/,'34$1'):'';return 'https://wa.me/'+d+'?text='+encodeURIComponent(texto)}};
/* Se arranca cuando ya se han cargado todas las partes */
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mostrar);else setTimeout(mostrar,0);
})();
