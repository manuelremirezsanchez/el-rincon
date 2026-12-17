/* El Rincón — Día a día: el tiempo, la radio, las noticias, «Contar mi vida», mis avisos y la lupa. */
(function(){
'use strict';
var R=window.R,P=R.P,st=R.st,esc=R.esc,$=R.$;
var D=window.RINCON||{};
var getJSON=function(url){return fetch(url,{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})};

/* ======================= EL TIEMPO ======================= */
var CIELO={0:['☀️','Despejado'],1:['🌤️','Casi despejado'],2:['⛅','Algunas nubes'],3:['☁️','Nublado'],45:['🌫️','Niebla'],48:['🌫️','Niebla'],
  51:['🌦️','Llovizna'],53:['🌦️','Llovizna'],55:['🌧️','Llovizna fuerte'],61:['🌧️','Lluvia'],63:['🌧️','Lluvia'],65:['🌧️','Mucha lluvia'],
  66:['🌧️','Lluvia helada'],67:['🌧️','Lluvia helada'],71:['🌨️','Nieve'],73:['🌨️','Nieve'],75:['❄️','Mucha nieve'],77:['🌨️','Nieve'],
  80:['🌦️','Chubascos'],81:['🌧️','Chubascos'],82:['⛈️','Chubascos fuertes'],85:['🌨️','Nieve'],86:['❄️','Mucha nieve'],95:['⛈️','Tormenta'],96:['⛈️','Tormenta'],99:['⛈️','Tormenta']};
var cielo=function(c){return CIELO[c]||['🌡️','']};
var lugar=function(){var c=R.cfg();return c&&c.lugar};
var tiempoCache=function(){var t=st.get('tiempo',null),l=lugar();return t&&l&&t.lat===l.lat&&Date.now()-t.cuando<3*3600e3?t:null};
var pedirTiempo=function(){
  var l=lugar();if(!l)return Promise.reject('sin lugar');
  var c=tiempoCache();if(c)return Promise.resolve(c);
  return getJSON('https://api.open-meteo.com/v1/forecast?latitude='+l.lat+'&longitude='+l.lon+'&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=4')
    .then(function(d){var t={lat:l.lat,cuando:Date.now(),ahora:{t:Math.round(d.current.temperature_2m),c:d.current.weather_code},dias:d.daily.time.map(function(f,i){return {f:f,c:d.daily.weather_code[i],max:Math.round(d.daily.temperature_2m_max[i]),min:Math.round(d.daily.temperature_2m_min[i]),ll:d.daily.precipitation_probability_max?d.daily.precipitation_probability_max[i]:0}})};st.set('tiempo',t);return t});
};
var consejo=function(d){
  if(d.ll>=60)return '☂️ Coja el paraguas: es fácil que llueva.';
  if(d.max>=33)return '🥵 Hará mucho calor. Beba agua y no salga en las horas de sol.';
  if(d.min<=2)return '🧣 Hará mucho frío. Abríguese bien al salir.';
  if(d.max<=12)return '🧥 Día fresco. Mejor salir con chaqueta.';
  return '😊 Buen día para dar un paseo.';
};
var nombreDia=function(f,i){if(i===0)return 'Hoy';if(i===1)return 'Mañana';var s=new Date(f+'T12:00').toLocaleDateString('es-ES',{weekday:'long'});return s.charAt(0).toUpperCase()+s.slice(1)};
/* En el inicio, pequeñito */
R.EXTRAS.push(function(){
  if(!lugar())return '';
  var c=tiempoCache(),txt=c?cielo(c.ahora.c)[0]+' '+c.ahora.t+'°':'🌡️ …';
  setTimeout(function(){var e=$('tiempo-ini');if(!e)return;pedirTiempo().then(function(t){var e2=$('tiempo-ini');if(e2)e2.querySelector('span').textContent=cielo(t.ahora.c)[0]+' '+t.ahora.t+'° '+lugar().n}).catch(function(){var e3=$('tiempo-ini');if(e3&&!c)e3.hidden=true})},0);
  return '<a class="tira" id="tiempo-ini" href="#tiempo"><span>'+txt+' '+esc(lugar().n)+'</span></a>';
});
P.tiempo=function(){
  if(!lugar())return {volver:'#inicio',html:'<h1>El tiempo</h1><p>¿De qué pueblo o ciudad quiere ver el tiempo?</p>'+formLugar(),luego:activarLugar};
  return {volver:'#inicio',html:'<h1>El tiempo en '+esc(lugar().n)+'</h1><div id="tiempo"><p class="suave">Mirando el tiempo…</p></div>'+
    '<div class="pila"><button type="button" class="btn ancho suave-btn" id="cambiar">📍 Cambiar de pueblo</button></div>',
    luego:function(){
      $('cambiar').onclick=function(){var c=R.cfg();delete c.lugar;R.guardar(c);st.set('tiempo',null);R.mostrar()};
      pedirTiempo().then(function(t){
        var h=t.dias[0];
        $('tiempo').innerHTML='<div class="tiempo-hoy"><div class="tiempo-ico" aria-hidden="true">'+cielo(t.ahora.c)[0]+'</div><div><p class="tiempo-grados">'+t.ahora.t+'°</p><p>'+cielo(t.ahora.c)[1]+'</p><p class="suave">Hoy: máxima '+h.max+'°, mínima '+h.min+'°</p></div></div>'+
          '<p class="bien">'+consejo(h)+'</p>'+
          '<div class="tiempo-dias">'+t.dias.slice(1).map(function(d,i){return '<div><b>'+nombreDia(d.f,i+1)+'</b><span aria-hidden="true">'+cielo(d.c)[0]+'</span><span>'+d.max+'° / '+d.min+'°</span><small>'+cielo(d.c)[1]+'</small></div>'}).join('')+'</div>';
      }).catch(function(){$('tiempo').innerHTML='<p class="nota-ayuda">📶 Ahora no se puede mirar el tiempo. Compruebe que tiene internet y pruebe más tarde.</p>'});
    }};
};
var formLugar=function(){return (navigator.geolocation?'<div class="pila"><button type="button" class="pri ancho grande-btn" id="aqui">📍 Usar dónde estoy ahora</button></div><p class="lee">O escriba el nombre de su pueblo:</p>':'')+
  '<label for="pueblo">Pueblo o ciudad</label><input id="pueblo" placeholder="Por ejemplo: Zaragoza" autocomplete="address-level2">'+
  '<div class="pila"><button type="button" class="btn ancho" id="buscar">🔍 Buscar</button></div><div id="lugares" aria-live="polite"></div>'};
var guardarLugar=function(l){var c=R.cfg();c.lugar=l;R.guardar(c);st.set('tiempo',null);R.mostrar()};
var activarLugar=function(){
  $('buscar').onclick=function(){
    var q=$('pueblo').value.trim();if(!q){$('lugares').innerHTML='<p class="aviso">Escriba el nombre del pueblo.</p>';return}
    $('lugares').innerHTML='<p class="suave">Buscando…</p>';
    getJSON('https://geocoding-api.open-meteo.com/v1/search?count=6&language=es&countryCode=ES&name='+encodeURIComponent(q)).then(function(d){
      var r=d.results||[];
      if(!r.length){$('lugares').innerHTML='<p class="aviso">No lo encontramos. Pruebe a escribirlo de otra forma.</p>';return}
      $('lugares').innerHTML='<p>¿Cuál es?</p><div class="pila">'+r.map(function(x,i){return '<button type="button" class="btn ancho opcion" data-i="'+i+'"><span><b>'+esc(x.name)+'</b><small>'+esc([x.admin2,x.admin1].filter(Boolean).join(', '))+'</small></span></button>'}).join('')+'</div>';
      $('lugares').onclick=function(e){var b=e.target.closest('[data-i]');if(!b)return;var x=r[+b.dataset.i];guardarLugar({n:x.name,lat:+x.latitude.toFixed(3),lon:+x.longitude.toFixed(3)})};
    }).catch(function(){$('lugares').innerHTML='<p class="nota-ayuda">📶 Ahora no se puede buscar. Compruebe que tiene internet.</p>'});
  };
  $('pueblo').onkeydown=function(e){if(e.key==='Enter')$('buscar').click()};
  if($('aqui'))$('aqui').onclick=function(){
    $('lugares').innerHTML='<p class="nota-ayuda">Si el móvil le pregunta, toque «Permitir».</p>';$('lugares').scrollIntoView({block:'center'});
    navigator.geolocation.getCurrentPosition(function(p){guardarLugar({n:'su zona',lat:+p.coords.latitude.toFixed(3),lon:+p.coords.longitude.toFixed(3)})},
      function(){$('lugares').innerHTML='<p class="aviso">No hemos podido saber dónde está. Escriba el nombre del pueblo.</p>'},{timeout:15000});
  };
};
R.formLugar=formLugar;R.activarLugar=activarLugar;

/* ======================= LA RADIO ======================= */
var audio=null,sonando=null;
var BUSCADORES=['https://all.api.radio-browser.info','https://de2.api.radio-browser.info','https://nl1.api.radio-browser.info'];
var normal=function(t){return String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]+/g,' ').trim().split(/\s+/)};
/* Emisoras locales o regionales: a la hora de comer dan las noticias de su ciudad (en Logroño salía COPE Canarias) */
var LOCALES=/copesedes|sedes\/|_aso_|ser_mas_|\/(and|ara|cnr|cat|gal|eus|val|mad)\/|sansebastian|tenerife|albacete|granada|valladolid|moron|sevilla|bilbao|barcelona/i;
var esLocal=function(u){return LOCALES.test(u||'')};
var direcciones=null;
var cargarDirecciones=function(){if(direcciones)return Promise.resolve(direcciones);return getJSON('datos/radios.json').then(function(d){direcciones=d.radios||{};return direcciones}).catch(function(){direcciones={};return direcciones})};
var buscarEmisora=function(r,k){
  k=k||0;if(k>=BUSCADORES.length)return Promise.reject('no');
  var nombre=r.buscar.split('|')[0],b=normal(nombre);
  return getJSON(BUSCADORES[k]+'/json/stations/search?countrycode=ES&hidebroken=true&order=votes&reverse=true&limit=20&name='+encodeURIComponent(nombre))
    .then(function(l){var u=(l||[]).filter(function(s){var n=normal(s.name);return n.join(' ')===b.join(' ')&&!s.hls&&/^https:/.test(s.url_resolved||'')&&!esLocal(s.url_resolved)}).map(function(s){return s.url_resolved});if(!u.length)throw new Error('vacío');return u.slice(0,3)})
    .catch(function(){return buscarEmisora(r,k+1)});
};
var barraRadio=function(){
  var b=$('radio-barra');
  /* Clase en <body> para móviles antiguos que no entienden body:has(.radio-barra) */
  document.body.classList.toggle('con-radio',!!sonando);
  if(!sonando){if(b)b.remove();return}
  if(!b){b=document.createElement('div');b.id='radio-barra';b.className='radio-barra';document.body.appendChild(b)}
  b.innerHTML='<a href="#radio">📻 '+esc(sonando.t)+'</a><button type="button" id="radio-parar">⏹ Parar</button>';
  $('radio-parar').onclick=pararRadio;
};
var pararRadio=function(){if(audio){audio.pause();audio.removeAttribute('src');audio.load()}sonando=null;barraRadio();if(location.hash==='#radio')R.mostrar()};
var ponerRadio=function(r,aviso){
  audio=audio||new Audio();
  aviso('<p class="suave">Poniendo '+esc(r.t)+'…</p>');
  var probar=function(urls,i){
    if(i>=urls.length)return Promise.reject('no');
    audio.src=urls[i];
    return audio.play().catch(function(){return probar(urls,i+1)});
  };
  cargarDirecciones().then(function(d){
    /* Primero las que el robot ha escuchado esta mañana; si no hay, las oficiales de datos/vida.js */
    var urls=(d[r.id]||[]).concat((r.urls||[]).filter(function(u){return (d[r.id]||[]).indexOf(u)<0})).filter(function(u){return !esLocal(u)});
    return probar(urls,0).catch(function(){return buscarEmisora(r).then(function(u){return probar(u,0)})});
  }).then(function(){sonando=r;st.set('ultimaRadio',r.id);barraRadio();aviso('');if(location.hash==='#radio')R.mostrar()})
    .catch(function(){aviso('<p class="nota-ayuda">📶 Ahora no se puede poner '+esc(r.t)+'. Pruebe otra emisora o más tarde.</p>')});
};
P.radio=function(){
  var lista=D.radios||[];
  return {volver:'#inicio',html:'<h1>La radio</h1>'+
    (sonando?'<div class="hoy-tarjeta"><p class="paso">Está sonando</p><h2>'+sonando.ico+' '+esc(sonando.t)+'</h2><button type="button" class="pri ancho grande-btn" id="parar">⏹ Parar la radio</button></div>':'<p>Toque una emisora para escucharla. Suba el volumen con los botones del lado del móvil.</p>')+
    '<div id="radio-msg" aria-live="polite"></div>'+
    '<div class="radios">'+lista.map(function(r){return '<button type="button" class="radio'+(sonando&&sonando.id===r.id?' on':'')+'" style="--c:'+r.c+'" data-r="'+r.id+'"><span aria-hidden="true">'+r.ico+'</span>'+esc(r.t)+'</button>'}).join('')+'</div>'+
    '<p class="suave centro">La radio sigue sonando aunque vaya a otra parte de El Rincón.</p>',
    luego:function(){
      if($('parar'))$('parar').onclick=pararRadio;
      app.onclick=function(e){var b=e.target.closest('[data-r]');if(!b)return;var r=lista.filter(function(x){return x.id===b.dataset.r})[0];ponerRadio(r,function(h){var m=$('radio-msg');if(m)m.innerHTML=h})};
    }};
};
var app=R.app;

/* ======================= LAS NOTICIAS ======================= */
var SECC={espana:{t:'España',ico:'🇪🇸'},deportes:{t:'Deportes',ico:'⚽'},buenas:{t:'Buenas noticias',ico:'🌻'},cultura:{t:'Cultura y fiestas',ico:'🎭'}};
var noticias=null,nIdx=0,nSec=null;
var cargarNoticias=function(){
  if(noticias)return Promise.resolve(noticias);
  return getJSON('datos/noticias.json').catch(function(){return getJSON('https://raw.githubusercontent.com/manuelremirezsanchez/el-rincon/main/datos/noticias.json')})
    .then(function(d){noticias=d;return d});
};
P.noticias=function(){
  return {volver:'#inicio',html:'<h1>Noticias</h1><div id="nots"><p class="suave">Cargando las noticias de hoy…</p></div>',
    luego:function(){
      cargarNoticias().then(function(d){
        var lista=(d.noticias||[]);
        if(!lista.length){$('nots').innerHTML='<p class="bien">📰 Las noticias llegan solas cada mañana. Vuelva un poco más tarde.</p>';return}
        var secs=Object.keys(SECC).filter(function(s){return lista.some(function(n){return n.sec===s})});
        $('nots').innerHTML='<p class="suave">'+esc(d.fechaTexto||'')+'</p><p>¿Qué quiere leer?</p><div class="secciones">'+
          '<button type="button" class="seccion" data-s="todas"><span class="bola" aria-hidden="true">📰</span>Todas</button>'+
          secs.map(function(s){return '<button type="button" class="seccion" data-s="'+s+'"><span class="bola" aria-hidden="true">'+SECC[s].ico+'</span>'+SECC[s].t+'</button>'}).join('')+'</div>'+
          '<p class="suave centro">Sin sucesos ni noticias tristes. Se actualizan solas cada mañana.</p>';
        $('nots').onclick=function(e){var b=e.target.closest('[data-s]');if(!b)return;nSec=b.dataset.s;nIdx=0;location.hash='#noticia'};
      }).catch(function(){$('nots').innerHTML='<p class="nota-ayuda">📶 Ahora no se pueden cargar las noticias. Compruebe que tiene internet.</p>'});
    }};
};
P.noticia=function(){
  if(!noticias||!nSec){location.replace('#noticias');return null}
  var lista=noticias.noticias.filter(function(n){return nSec==='todas'||n.sec===nSec});
  if(!lista.length){location.replace('#noticias');return null}
  nIdx=Math.max(0,Math.min(nIdx,lista.length-1));
  var n=lista[nIdx],s=SECC[n.sec]||{t:'',ico:'📰'};
  return {volver:'#noticias',html:
    '<p class="paso">'+s.ico+' '+esc(s.t)+' · '+(nIdx+1)+' de '+lista.length+'</p>'+
    '<div class="barra-progreso"><span style="width:'+Math.round((nIdx+1)/lista.length*100)+'%"></span></div>'+
    '<article class="noticia"><h1>'+esc(n.t)+'</h1>'+(n.x?'<p>'+esc(n.x)+'</p>':'')+'<p class="suave">'+esc(n.fuente||'')+'</p></article>'+
    '<div class="sig-fijo">'+(nIdx<lista.length-1?'<button type="button" class="pri ancho grande-btn" id="sig">Siguiente noticia →</button>':'<a class="btn pri ancho grande-btn" href="#noticias">✓ Ya las ha leído todas</a>')+'</div>'+
    '<div class="pila">'+(nIdx?'<button type="button" class="btn ancho" id="ant">← La anterior</button>':'')+
    (n.link?'<a class="btn ancho suave-btn" href="'+esc(n.link)+'" target="_blank" rel="noopener">Leer la noticia entera</a>':'')+'</div>',
    luego:function(){if($('sig'))$('sig').onclick=function(){nIdx++;R.mostrar()};if($('ant'))$('ant').onclick=function(){nIdx--;R.mostrar()}}};
};

/* ======================= CONTAR MI VIDA ======================= */
/* Los audios se guardan en el propio móvil (IndexedDB). Los textos, en localStorage. */
var bd=function(){return new Promise(function(ok,mal){if(!window.indexedDB)return mal('no');var r=indexedDB.open('rincon',1);r.onupgradeneeded=function(){r.result.createObjectStore('audios')};r.onsuccess=function(){ok(r.result)};r.onerror=mal})};
var guardarAudio=function(k,blob){return bd().then(function(db){return new Promise(function(ok,mal){var t=db.transaction('audios','readwrite');t.objectStore('audios').put(blob,k);t.oncomplete=ok;t.onerror=mal})})};
var leerAudio=function(k){return bd().then(function(db){return new Promise(function(ok){var q=db.transaction('audios').objectStore('audios').get(k);q.onsuccess=function(){ok(q.result||null)};q.onerror=function(){ok(null)}})}).catch(function(){return null})};
var diaN=function(){var d=new Date();return Math.floor((d-new Date(d.getFullYear(),0,0))/864e5)};
var vIdx=null;
var preguntaHoy=function(){var l=D.preguntasVida||[];return vIdx!=null?vIdx:diaN()%l.length};
P.recuerdos=function(){
  var l=D.preguntasVida||[],i=preguntaHoy(),q=l[i],resp=st.get('vida',{}),r=resp[i]||{};
  var cfg=R.cfg(),p1=cfg&&cfg.personas&&cfg.personas[0];
  var grabar=!!(navigator.mediaDevices&&window.MediaRecorder);
  return {volver:'#inicio',html:
    '<p class="paso">'+(vIdx==null?'La pregunta de hoy':'Pregunta '+(i+1))+'</p>'+
    '<h1 class="pregunta-vida">'+esc(q)+'</h1>'+
    '<p>Cuéntelo con su voz. Luego, si quiere, se lo manda a su familia.</p>'+
    (grabar?'<div class="pila"><button type="button" class="pri ancho grande-btn" id="grabar">🎤 Grabar mi respuesta</button></div>':'')+
    '<div id="grab" aria-live="polite"></div>'+
    '<details class="porque"'+(r.t?' open':'')+'><summary>✍️ Prefiero escribirlo</summary><textarea id="txt" placeholder="Escriba aquí su recuerdo">'+esc(r.t||'')+'</textarea><button type="button" class="btn ancho" id="guardarTxt">Guardar</button></details>'+
    '<div class="pila"><button type="button" class="btn ancho" id="otra">🔀 Otra pregunta</button><a class="btn ancho" href="#libro">📖 Mi libro de recuerdos</a></div>',
    luego:function(){
      var mostrarAudio=function(blob){
        var u=URL.createObjectURL(blob),f=null;
        try{f=new File([blob],'mi-recuerdo.'+(blob.type.indexOf('mp4')>=0?'m4a':'webm'),{type:blob.type})}catch(e){}
        var compartir=f&&navigator.canShare&&navigator.canShare({files:[f]});
        $('grab').innerHTML='<div class="hoy-tarjeta"><p class="lee"><b>✅ Su recuerdo está guardado.</b></p><audio controls src="'+u+'"></audio>'+
          (compartir?'<button type="button" class="pri ancho" id="mandar">📲 Mandárselo a la familia</button>':
            (p1?'<a class="btn ancho" target="_blank" rel="noopener" href="'+esc(R.whatsapp('Te cuento un recuerdo. La pregunta era: «'+q+'». ¡Llámame y te lo cuento!',p1.t))+'">📲 Avisar a '+esc(p1.n)+' por WhatsApp</a>':''))+
          '<a class="btn ancho suave-btn" download="'+(f?f.name:'recuerdo.webm')+'" href="'+u+'">💾 Guardar el audio en el móvil</a></div>';
        if($('mandar'))$('mandar').onclick=function(){navigator.share({files:[f],title:'Un recuerdo',text:'«'+q+'»'}).catch(function(){})};
      };
      leerAudio('v'+i).then(function(b){if(b)mostrarAudio(b)});
      if($('grabar'))$('grabar').onclick=function(){
        var btn=$('grabar');
        if(btn.dataset.rec){btn.dataset.rec='';try{window._rec.stop()}catch(e){}return}
        $('grab').innerHTML='<p class="nota-ayuda">Si el móvil le pregunta si puede usar el micrófono, toque «Permitir».</p>';
        navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){
          var trozos=[],rec=new MediaRecorder(s);window._rec=rec;
          rec.ondataavailable=function(e){if(e.data.size)trozos.push(e.data)};
          rec.onstop=function(){s.getTracks().forEach(function(t){t.stop()});var blob=new Blob(trozos,{type:rec.mimeType||'audio/webm'});
            guardarAudio('v'+i,blob).catch(function(){});var resp=st.get('vida',{});resp[i]=resp[i]||{};resp[i].audio=true;resp[i].f=R.hoyK();st.set('vida',resp);
            R.ganar(2);R.marcarDia();btn.className='pri ancho grande-btn';btn.textContent='🎤 Grabar otra vez';mostrarAudio(blob)};
          rec.start();btn.dataset.rec='1';btn.className='ancho grande-btn grabando-btn';btn.textContent='⏹ Ya he terminado';
          $('grab').innerHTML='<p class="bien">🔴 Grabando… Hable tranquilo. Cuando acabe, toque «Ya he terminado».</p>';
        }).catch(function(){$('grab').innerHTML='<p class="aviso">El móvil no nos deja usar el micrófono. Pruebe a escribirlo, o pida a un familiar que le dé permiso.</p>'});
      };
      $('guardarTxt').onclick=function(){var resp=st.get('vida',{});resp[i]=resp[i]||{};var nuevo=!resp[i].t;resp[i].t=$('txt').value.trim();resp[i].f=R.hoyK();st.set('vida',resp);if(nuevo&&resp[i].t){R.ganar(2);R.marcarDia()}$('guardarTxt').textContent='✓ Guardado'};
      $('otra').onclick=function(){vIdx=Math.floor(Math.random()*l.length);R.mostrar()};
    }};
};
P.libro=function(){
  var l=D.preguntasVida||[],resp=st.get('vida',{}),ks=Object.keys(resp).filter(function(k){return resp[k].t||resp[k].audio});
  var c=R.cfg();
  return {volver:'#recuerdos',html:'<h1>Mi libro de recuerdos</h1>'+
    (ks.length?'<p>'+ks.length+(ks.length===1?' recuerdo guardado':' recuerdos guardados')+'. Se pueden imprimir para regalar a la familia.</p>'+
      '<div class="libro"><h2 class="solo-imprimir">Los recuerdos de '+esc(c&&c.nombre||'')+'</h2>'+ks.map(function(k){return '<section><h2>'+esc(l[k]||'')+'</h2>'+(resp[k].t?'<p>'+esc(resp[k].t).replace(/\n/g,'<br>')+'</p>':'')+(resp[k].audio?'<audio controls data-k="v'+k+'"></audio>':'')+'</section>'}).join('')+'</div>'+
      '<div class="pila"><button type="button" class="btn ancho" id="imprimir">🖨️ Imprimir mi libro</button></div>'
      :'<p>Todavía no ha contado ningún recuerdo. ¡Anímese con la pregunta de hoy!</p><div class="pila"><a class="btn pri ancho" href="#recuerdos">Contar un recuerdo</a></div>'),
    luego:function(){
      app.querySelectorAll('audio[data-k]').forEach(function(a){leerAudio(a.dataset.k).then(function(b){if(b)a.src=URL.createObjectURL(b);else a.remove()})});
      if($('imprimir'))$('imprimir').onclick=function(){window.print()};
    }};
};

/* ======================= MIS AVISOS (pastillas y citas) ======================= */
var avisos=function(){return st.get('avisos',[])};
var tomadas=function(){var t=st.get('tomadas',{});return t.dia===R.hoyK()?t:{dia:R.hoyK(),ids:[]}};
var hoyISO=function(d){d=d||new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)};
var manana=function(){var d=new Date();d.setDate(d.getDate()+1);return hoyISO(d)};
var fechaBonita=function(f){if(f===hoyISO())return 'Hoy';if(f===manana())return 'Mañana';return new Date(f+'T12:00').toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'})};
/* En el inicio: lo que toca hoy. Si ya pasó la hora y no la ha marcado (por ejemplo, pulsó «Luego»), sale como «Pendiente» hasta que la marque */
var pasada=function(a){if(!a.hora)return false;var d=new Date(),h=a.hora.split(':');return d.getHours()*60+d.getMinutes()>=(+h[0])*60+(+h[1]||0)};
R.EXTRAS.push(function(){
  var t=tomadas(),hoy=avisos().filter(function(a){return a.tipo==='pastilla'&&t.ids.indexOf(a.id)<0});
  var citas=avisos().filter(function(a){return a.tipo==='cita'&&(a.fecha===hoyISO()||a.fecha===manana())});
  if(!hoy.length&&!citas.length)return '';
  return '<a class="aviso-inicio" href="#avisos">'+hoy.slice(0,2).map(function(a){return '<span class="aviso-linea"><span class="bola" aria-hidden="true"><svg class="glifo" viewBox="0 0 24 24"><use href="#g-avisos" xlink:href="#g-avisos"/></svg></span><span>'+(pasada(a)?'<b class="pendiente">Pendiente</b> ':'')+esc(a.hora||'')+' · '+esc(a.t)+(pasada(a)?'<small>Toque aquí cuando se la tome</small>':'')+'</span></span>'}).join('')+
    citas.slice(0,1).map(function(a){return '<span class="aviso-linea"><span class="bola" aria-hidden="true"><svg class="glifo" viewBox="0 0 24 24"><use href="#g-cita" xlink:href="#g-cita"/></svg></span><span>'+fechaBonita(a.fecha)+' '+esc(a.hora||'')+' · '+esc(a.t)+'</span></span>'}).join('')+'</a>';
});
var ics=function(a){
  var dt=(a.tipo==='cita'?a.fecha:hoyISO()).replace(/-/g,'')+'T'+(a.hora||'09:00').replace(':','')+'00';
  var lineas=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//El Rincon//ES','BEGIN:VEVENT','UID:'+a.id+'@el-rincon','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z',
    'DTSTART:'+dt,'DURATION:PT15M','SUMMARY:'+(a.tipo==='cita'?'Cita: ':'Pastilla: ')+a.t.replace(/[,;\\\n]/g,' ')];
  if(a.tipo==='pastilla')lineas.push('RRULE:FREQ=DAILY');
  lineas.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+a.t.replace(/[,;\\]/g,' '),'TRIGGER:'+(a.tipo==='cita'?'-PT60M':'PT0M'),'END:VALARM','END:VEVENT','END:VCALENDAR');
  return 'data:text/calendar;charset=utf-8,'+encodeURIComponent(lineas.join('\r\n'));
};
P.avisos=function(){
  var l=avisos(),t=tomadas();
  var pastillas=l.filter(function(a){return a.tipo==='pastilla'}).sort(function(a,b){return (a.hora||'').localeCompare(b.hora||'')});
  var citas=l.filter(function(a){return a.tipo==='cita'&&a.fecha>=hoyISO()}).sort(function(a,b){return (a.fecha+a.hora).localeCompare(b.fecha+b.hora)});
  return {volver:'#inicio',html:'<h1>Pastillas de hoy</h1>'+(pastillas.length?'<div class="pila">'+pastillas.map(function(a){var ok=t.ids.indexOf(a.id)>=0;
      return '<button type="button" class="btn ancho opcion pastilla'+(ok?' tomada':'')+'" data-tomar="'+a.id+'"><span class="ico" aria-hidden="true">'+(ok?'✅':'💊')+'</span><span><b>'+esc(a.hora||'')+' · '+esc(a.t)+'</b><small>'+(ok?'Tomada. ¡Muy bien!':'Toque aquí cuando se la tome')+'</small></span></button>'}).join('')+'</div>':'<p class="suave">No hay pastillas apuntadas.</p>')+
    '<h2 style="margin-top:22px">🩺 Próximas citas</h2>'+(citas.length?'<ul class="lista-grande">'+citas.map(function(a){return '<li><b>'+fechaBonita(a.fecha)+(a.hora?' a las '+esc(a.hora):'')+'</b><br>'+esc(a.t)+'</li>'}).join('')+'</ul>':'<p class="suave">No hay citas apuntadas.</p>')+
    '<div class="pila"><a class="btn ancho" href="#avisos-editar">✏️ Apuntar o quitar avisos</a></div>',
    luego:function(){app.onclick=function(e){var b=e.target.closest('[data-tomar]');if(!b)return;var t=tomadas(),i=t.ids.indexOf(b.dataset.tomar);if(i>=0)t.ids.splice(i,1);else t.ids.push(b.dataset.tomar);st.set('tomadas',t);R.mostrar()}}};
};
P['avisos-editar']=function(){
  var l=avisos();
  return {volver:'#avisos',html:'<h1>Apuntar avisos</h1><p>Pastillas de cada día y citas con el médico.</p>'+
    (l.length?'<ul class="lista-grande">'+l.map(function(a){return '<li class="aviso-fila"><span>'+(a.tipo==='cita'?'🩺 '+fechaBonita(a.fecha)+' ':'💊 ')+esc(a.hora||'')+' · '+esc(a.t)+'</span>'+
      '<span class="aviso-botones"><a class="btn mini" href="#alarma" data-alarma="'+a.id+'">⏰ Que suene</a><button type="button" class="btn mini" data-quitar="'+a.id+'" aria-label="Quitar '+esc(a.t)+'">✕</button></span></li>'}).join('')+'</ul>'+
      '<p class="suave">«⏰ Que suene» le ayuda a poner la alarma en el reloj del móvil, para que suene aunque El Rincón esté cerrado.</p>':'')+
    '<h2>Apuntar uno nuevo</h2>'+
    '<div class="dos"><button type="button" class="btn" data-tipo="pastilla" aria-pressed="true">💊 Pastilla</button><button type="button" class="btn" data-tipo="cita" aria-pressed="false">🩺 Cita</button></div>'+
    '<label for="av-t">¿Qué es?</label><input id="av-t" placeholder="Por ejemplo: Pastilla de la tensión" autocomplete="off">'+
    '<div id="av-fecha-c" hidden><label for="av-f">¿Qué día?</label><input id="av-f" type="date" min="'+hoyISO()+'"></div>'+
    '<label for="av-h">¿A qué hora?</label><input id="av-h" type="time" value="09:00">'+
    '<div id="av-msg" aria-live="polite"></div>'+
    '<div class="pila"><button type="button" class="pri ancho" id="av-guardar">✓ Apuntar</button></div>',
    luego:function(){
      var tipo='pastilla';
      app.onclick=function(e){
        var tb=e.target.closest('[data-tipo]');
        if(tb){tipo=tb.dataset.tipo;app.querySelectorAll('[data-tipo]').forEach(function(x){x.setAttribute('aria-pressed',x===tb)});$('av-fecha-c').hidden=tipo!=='cita';$('av-t').placeholder=tipo==='cita'?'Por ejemplo: Médico de cabecera':'Por ejemplo: Pastilla de la tensión';return}
        var al=e.target.closest('[data-alarma]');if(al){alarmaDe=al.dataset.alarma;return}
        var q=e.target.closest('[data-quitar]');
        if(q){st.set('avisos',avisos().filter(function(a){return a.id!==q.dataset.quitar}));R.mostrar()}
      };
      $('av-guardar').onclick=function(){
        var t=$('av-t').value.trim(),h=$('av-h').value,f=$('av-f').value;
        if(!t){$('av-msg').innerHTML='<p class="aviso">Escriba qué es.</p>';return}
        if(tipo==='cita'&&!f){$('av-msg').innerHTML='<p class="aviso">Elija el día de la cita.</p>';return}
        var l=avisos(),id='a'+Date.now();l.push({id:id,tipo:tipo,t:t.slice(0,60),hora:h,fecha:tipo==='cita'?f:''});st.set('avisos',l);alarmaDe=id;alarmaNueva=true;location.hash='#alarma';
      };
    }};
};

/* Pantalla «Que suene»: una web no puede poner alarmas por su cuenta, así que le guiamos
   para ponerla en el reloj del móvil (lo más fiable y lo que más suena) y, si quiere, en el calendario. */
var alarmaDe=null,alarmaNueva=false;
var esIOS=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
var horaDe=function(a){return a.tipo==='cita'?restaHora(a.hora||'09:00',60):(a.hora||'09:00')};
var restaHora=function(h,min){var p=h.split(':'),m=(+p[0])*60+(+p[1])-min;if(m<0)m+=1440;return ('0'+Math.floor(m/60)).slice(-2)+':'+('0'+m%60).slice(-2)};
var googleCal=function(a){
  var d=(a.tipo==='cita'?a.fecha:hoyISO()).replace(/-/g,''),h=(a.hora||'09:00').replace(':','')+'00',h2=restaHora(a.hora||'09:00',-15).replace(':','')+'00';
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent((a.tipo==='cita'?'🩺 ':'💊 ')+a.t)+
    '&dates='+d+'T'+h+'/'+d+'T'+h2+'&ctz=Europe/Madrid'+(a.tipo==='pastilla'?'&recur='+encodeURIComponent('RRULE:FREQ=DAILY'):'');
};
P.alarma=function(){
  var a=avisos().filter(function(x){return x.id===alarmaDe})[0];
  if(!a){location.replace('#avisos-editar');return null}
  var h=horaDe(a),nueva=alarmaNueva;alarmaNueva=false;
  return {volver:'#avisos-editar',html:(nueva?'<p class="nota-ayuda">✅ Apuntado. Ahora, para que suene:</p>':'')+
    '<h1>Que suene a las '+esc(h)+'</h1>'+
    '<div class="alarma-hora"><b>'+esc(h)+'</b><span>'+(a.tipo==='cita'?'🩺 '+esc(fechaBonita(a.fecha))+' · una hora antes de la cita':'💊 Todos los días')+'</span><span>'+esc(a.t)+'</span></div>'+
    '<p>Póngala en el <b>reloj</b> de su móvil. Así suena aunque El Rincón esté cerrado.</p>'+
    '<ol class="pasos-alarma"><li>Abra el «Reloj» ⏰ de su móvil.</li><li>Toque «Alarma» y luego el «+».</li><li>Ponga las <b>'+esc(h)+'</b>.</li><li>Toque «Guardar».</li></ol>'+
    (a.tipo==='cita'?'<p class="suave">Quítela después de la cita, para que no suene todos los días.</p>':'')+
    '<div class="pila"><button type="button" class="btn ancho" id="al-practicar">👆 Practicar antes en un móvil de juguete</button>'+
    '<button type="button" class="btn ancho" id="al-cal">📅 O apuntarlo en el calendario del móvil</button></div>'+
    '<div id="al-msg" aria-live="polite"></div>'+
    '<div class="pila"><a class="pri ancho" href="#avisos">✓ Ya está</a></div>',
    luego:function(){
      $('al-practicar').onclick=function(){R.abrirLeccion('alarma')};
      $('al-cal').onclick=function(){
        if(esIOS){location.href=ics(a);$('al-msg').innerHTML='<p class="nota-ayuda">Si sale un aviso, toque «Añadir» o «Añadir todo».</p>';return}
        window.open(googleCal(a),'_blank');$('al-msg').innerHTML='<p class="nota-ayuda">Se abre el calendario de Google. Toque «Guardar». Le avisará en la pantalla del móvil.</p>';
      };
    }};
};

/* Mientras El Rincón está abierto: a la hora de la pastilla (o 1 hora antes de la cita) suena y lo dice en grande */
var sonarAviso=function(){
  try{var C=window.AudioContext||window.webkitAudioContext;if(!C)return;var c=sonarAviso.c||(sonarAviso.c=new C());if(c.state==='suspended')c.resume();
    for(var r=0;r<3;r++)[880,660].forEach(function(f,i){var o=c.createOscillator(),g=c.createGain(),t=c.currentTime+r*0.9+i*0.25;
      o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(0.18,t+0.02);g.gain.exponentialRampToValueAtTime(0.001,t+0.22);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+0.25)});
  }catch(e){}
  if(navigator.vibrate)try{navigator.vibrate([400,200,400,200,400])}catch(e){}
};
var mirarAvisos=function(){
  if(document.querySelector('.alarma-ya'))return;
  var ahora=new Date(),hm=('0'+ahora.getHours()).slice(-2)+':'+('0'+ahora.getMinutes()).slice(-2),hoy=hoyISO();
  var sonado=st.get('sonado',{});if(sonado.dia!==R.hoyK())sonado={dia:R.hoyK(),ids:[]};
  var t=tomadas();
  var toca=avisos().filter(function(a){
    if(sonado.ids.indexOf(a.id)>=0)return false;
    if(a.tipo==='pastilla')return t.ids.indexOf(a.id)<0&&hm>=(a.hora||'09:00')&&hm<=restaHora(a.hora||'09:00',-30);
    return a.fecha===hoy&&hm>=horaDe(a)&&hm<=(a.hora||'09:00');
  })[0];
  if(!toca)return;
  sonado.ids.push(toca.id);st.set('sonado',sonado);
  var d=document.createElement('div');d.className='alarma-ya';d.setAttribute('role','alertdialog');d.setAttribute('aria-live','assertive');
  d.innerHTML='<div class="alarma-caja"><div class="alarma-ico" aria-hidden="true">'+(toca.tipo==='cita'?'🩺':'💊')+'</div>'+
    '<h2>'+(toca.tipo==='cita'?'Dentro de un rato tiene cita':'Es la hora de su pastilla')+'</h2><p><b>'+esc(toca.t)+'</b>'+(toca.tipo==='cita'?'<br>a las '+esc(toca.hora||''):'')+'</p>'+
    (toca.tipo==='pastilla'?'<button type="button" class="pri ancho" data-r="tomada">✅ Ya me la he tomado</button>':'')+
    '<button type="button" class="btn ancho" data-r="cerrar">'+(toca.tipo==='pastilla'?'Luego':'Entendido')+'</button></div>';
  d.onclick=function(e){var b=e.target.closest('[data-r]');if(!b)return;
    if(b.dataset.r==='tomada'){var tt=tomadas();if(tt.ids.indexOf(toca.id)<0)tt.ids.push(toca.id);st.set('tomadas',tt)}
    d.remove();if(location.hash==='#avisos'||location.hash==='#inicio'||location.hash==='')R.mostrar()};
  document.body.appendChild(d);sonarAviso();
  if(R.decir)try{R.decir((toca.tipo==='cita'?'Dentro de un rato tiene cita: ':'Es la hora de su pastilla: ')+toca.t)}catch(e){}
};
setInterval(mirarAvisos,20000);setTimeout(mirarAvisos,1500);
document.addEventListener('visibilitychange',function(){if(!document.hidden)mirarAvisos()});

/* ======================= LA LUPA ======================= */
var flujo=null;
var pararLupa=function(){if(flujo){flujo.getTracks().forEach(function(t){t.stop()});flujo=null}};
window.addEventListener('hashchange',function(){if(location.hash!=='#lupa')pararLupa()});
P.lupa=function(){
  var zoom=2.5,luz=false,quieta=false;
  return {volver:'#inicio',html:'<h1>Lupa</h1><p>Ponga el móvil encima de la letra pequeña.</p>'+
    '<div class="lupa" id="lupa"><video id="vid" playsinline muted autoplay></video><canvas id="foto" hidden></canvas>'+
      '<div class="lupa-espera" id="espera"><span aria-hidden="true">📷</span><b>Si el móvil le pregunta, toque «Permitir».</b></div></div>'+
    '<div id="lupa-msg" aria-live="polite"></div>'+
    '<div class="dos"><button type="button" class="btn" id="menos">➖ Menos</button><button type="button" class="btn" id="mas">➕ Más</button></div>'+
    '<div class="pila"><button type="button" class="pri ancho grande-btn" id="quieta">⏸ Dejar quieta la imagen</button><button type="button" class="btn ancho" id="luz" hidden>🔦 Encender la luz</button></div>',
    luego:function(){
      var v=$('vid'),pon=function(){v.style.transform='scale('+zoom+')';$('foto').style.transform='scale('+zoom+')'};pon();
      var sinCamara=function(t){
        if(!$('espera'))return;
        $('espera').innerHTML='<span aria-hidden="true">😕</span><b>'+t+'</b>'+
          '<button type="button" class="btn" id="otra">🔄 Probar otra vez</button>';
        $('otra').onclick=function(){R.mostrar()};
        $('menos').parentNode.hidden=true;$('quieta').parentNode.hidden=true;
      };
      if(!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)){sinCamara('Este móvil no deja usar la cámara desde aquí. Use la lupa de su móvil o unas gafas.');return}
      navigator.mediaDevices.getUserMedia({video:{facingMode:'environment',width:{ideal:1920}}}).then(function(s){
        if(!$('espera')){s.getTracks().forEach(function(t){t.stop()});return}
        flujo=s;v.srcObject=s;$('espera').hidden=true;
        var pista=s.getVideoTracks()[0],cap=pista.getCapabilities?pista.getCapabilities():{};
        if(cap.torch){$('luz').hidden=false;$('luz').onclick=function(){luz=!luz;pista.applyConstraints({advanced:[{torch:luz}]});this.textContent=luz?'🔦 Apagar la luz':'🔦 Encender la luz'}}
      }).catch(function(){sinCamara('La lupa necesita la cámara y el móvil no la ha dejado usar. Pida a un familiar que le dé permiso.')});
      $('mas').onclick=function(){zoom=Math.min(6,zoom+.5);pon()};
      $('menos').onclick=function(){zoom=Math.max(1,zoom-.5);pon()};
      $('quieta').onclick=function(){
        var cv=$('foto');quieta=!quieta;
        if(quieta){cv.width=v.videoWidth;cv.height=v.videoHeight;cv.getContext('2d').drawImage(v,0,0);cv.hidden=false;v.hidden=true;this.textContent='▶ Volver a mover'}
        else{cv.hidden=true;v.hidden=false;this.textContent='⏸ Dejar quieta la imagen'}
      };
    }};
};
})();
