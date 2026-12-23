/* El Rincón — Lo que puede hacer el familiar que ayuda (panel para la familia):
   mensaje cariñoso en el inicio, fotos de su gente, cumpleaños, su pueblo, voz, contraste,
   ponerla como app, prepararla desde otro móvil (enlace), copia de seguridad y ver cómo la usa. */
(function(){
'use strict';
var R=window.R,P=R.P,st=R.st,esc=R.esc,$=R.$,app=R.app;
var cfg=function(){return R.cfg()};
var guardarCfg=function(f){var c=cfg();f(c);R.guardar(c)};
var hoyDM=function(d){d=d||new Date();return ('0'+d.getDate()).slice(-2)+'/'+('0'+(d.getMonth()+1)).slice(-2)};
var mananaDM=function(){var d=new Date();d.setDate(d.getDate()+1);return hoyDM(d)};

/* ---------- En el inicio: mensaje del familiar, cumpleaños y opinión ---------- */
R.EXTRAS.unshift(function(){
  var c=cfg(),h='';
  if(c.mensaje)h+='<div class="nota-familia"><span aria-hidden="true">💌</span><span>'+esc(c.mensaje)+(c.mensajeDe?'<small>— '+esc(c.mensajeDe)+'</small>':'')+'</span></div>';
  (c.cumples||[]).forEach(function(x){
    var hoy=x.f===hoyDM(),man=x.f===mananaDM();if(!hoy&&!man)return;
    var p=(c.personas||[]).filter(function(p){return p.n.toLowerCase().indexOf(x.n.toLowerCase())>=0||x.n.toLowerCase().indexOf(p.n.toLowerCase())>=0})[0];
    h+='<div class="cumple"><span aria-hidden="true">🎂</span><span><b>'+(hoy?'¡Hoy':'Mañana')+' cumple '+esc(x.n)+(hoy?'!':'.')+'</b>'+(p?'<a class="btn pri" href="'+esc(R.enlaceLlamada(p.t))+'">📞 Llamarle para felicitarle</a>':'')+'</span></div>';
  });
  return h;
});
/* «¿Le gusta El Rincón?»: una vez, a partir del tercer día de uso */
R.EXTRAS.push(function(){
  var dias=st.get('diasUso',[]);
  if(dias.length<3||st.get('opinion',null))return '';
  return '<div class="opinion" id="opinion"><p><b>¿Le gusta El Rincón?</b></p><div class="caras"><button type="button" data-o="3" aria-label="Me gusta mucho">😀</button><button type="button" data-o="2" aria-label="Regular">😐</button><button type="button" data-o="1" aria-label="No me gusta">🙁</button></div></div>';
});
document.addEventListener('click',function(e){
  var b=e.target.closest('#opinion [data-o]');if(!b)return;
  st.set('opinion',{v:+b.dataset.o,f:R.hoyK()});
  $('opinion').innerHTML='<p class="bien">¡Gracias! '+(b.dataset.o==='3'?'Nos alegra mucho 😊':'Se lo diremos a quien lo hace para mejorarlo.')+'</p>';
});

/* ---------- Ver cómo lo usa: se apunta en el propio móvil qué pantallas abre y cuánto tiempo ---------- */
var ultimo=null;
var apuntar=function(){
  var h=(location.hash||'#inicio').slice(1).split('?')[0],ahora=Date.now(),reg=st.get('registro',[]);
  if(ultimo&&reg.length){reg[reg.length-1].s=Math.round((ahora-ultimo)/1000)}
  reg.push({h:h,t:ahora});if(reg.length>400)reg=reg.slice(-400);st.set('registro',reg);ultimo=ahora;
  var dias=st.get('diasUso',[]);if(dias.indexOf(R.hoyK())<0){dias.push(R.hoyK());st.set('diasUso',dias.slice(-60))}
};
window.addEventListener('hashchange',apuntar);setTimeout(apuntar,0);

/* ---------- Voz y contraste ---------- */
var ponerContraste=function(){document.documentElement.classList.toggle('contraste',!!(cfg()&&cfg().contraste))};
ponerContraste();

/* ---------- Instalar como app ---------- */
var aviso=null;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();aviso=e});
var esIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
var instalada=function(){return window.matchMedia&&matchMedia('(display-mode: standalone)').matches||navigator.standalone};

/* ---------- Enlaces para prepararlo desde otro móvil y copias de seguridad ---------- */
var aTexto=function(o){return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
var deTexto=function(t){t=t.replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';return JSON.parse(decodeURIComponent(escape(atob(t))))};
var preparacion=function(conTodo){
  var c=JSON.parse(JSON.stringify(cfg()));
  (c.personas||[]).forEach(function(p){delete p.foto});
  var o={v:1,cfg:c,avisos:st.get('avisos',[])};
  if(conTodo){o.estrellas=st.get('estrellas',0);o.aprender=st.get('aprender',{});o.racha=st.get('racha',null);o.partidas=st.get('partidas',{});o.vida=st.get('vida',{})}
  return R.WEB+'#importar='+aTexto(o);
};
var importado=null;
P.importar=function(){
  var m=location.hash.match(/importar=([^&]+)/);
  try{importado=m?deTexto(m[1]):importado}catch(e){importado=null}
  if(!importado||!importado.cfg)return {volver:'#inicio',html:'<h1>Este enlace no funciona</h1><p>Puede que esté incompleto. Pida que se lo vuelvan a mandar.</p><div class="pila"><a class="btn pri ancho" href="#inicio">Ir al inicio</a></div>'};
  var c=importado.cfg,todo=importado.estrellas!=null;
  return {sinVolver:true,html:'<div class="grande-ico" aria-hidden="true">🎁</div><h1 class="centro">'+(todo?'Recuperar El Rincón':'Le han preparado El Rincón')+'</h1>'+
    '<p class="centro">'+(todo?'Con todo lo que tenía: estrellas, lecciones, avisos y su gente.':'Su familia lo ha dejado listo'+(c.nombre?' para '+esc(c.nombre):'')+': su gente, sus botones y su letra.')+'</p>'+
    (cfg()?'<p class="centro suave">Se cambiará lo que tiene ahora en este móvil.</p>':'')+
    '<div class="pila"><button type="button" class="pri ancho grande-btn" id="si">✓ Sí, ponerlo así</button><a class="btn ancho" href="#inicio">No, gracias</a></div>',
    luego:function(){$('si').onclick=function(){
      var antes=cfg();if(antes&&antes.personas)(c.personas||[]).forEach(function(p){var v=antes.personas.filter(function(a){return a.t===p.t&&a.foto})[0];if(v)p.foto=v.foto});
      R.guardar(c);st.set('avisos',importado.avisos||[]);
      if(todo){st.set('estrellas',importado.estrellas);st.set('aprender',importado.aprender||{});if(importado.racha)st.set('racha',importado.racha);st.set('partidas',importado.partidas||{});st.set('vida',importado.vida||{})}
      importado=null;history.replaceState(null,'',location.pathname+'#inicio');location.reload();
    }}};
};

/* ---------- Pantallas del panel ---------- */
P['familia-mensaje']=function(){
  var c=cfg();
  return {volver:'#familia',html:'<h1>Un mensaje cariñoso</h1><p>Saldrá en el inicio cada vez que entre. Cámbielo cuando quiera.</p>'+
    '<label for="msj">Mensaje</label><textarea id="msj" maxlength="140" placeholder="Por ejemplo: ¡Abuelo, el domingo vamos a comer! Te quiero 😘">'+esc(c.mensaje||'')+'</textarea>'+
    '<label for="de">¿Quién lo manda?</label><input id="de" maxlength="30" placeholder="Por ejemplo: Tu nieta Lucía" value="'+esc(c.mensajeDe||'')+'">'+
    '<div class="pila"><button type="button" class="pri ancho" id="ok">✓ Guardar</button>'+(c.mensaje?'<button type="button" class="btn ancho" id="quitar">Quitar el mensaje</button>':'')+'</div>',
    luego:function(){
      $('ok').onclick=function(){guardarCfg(function(c){c.mensaje=$('msj').value.trim();c.mensajeDe=$('de').value.trim()});location.hash='#familia'};
      if($('quitar'))$('quitar').onclick=function(){guardarCfg(function(c){delete c.mensaje;delete c.mensajeDe});location.hash='#familia'};
    }};
};
var reducirFoto=function(file,cb){
  var img=new Image(),u=URL.createObjectURL(file);
  img.onload=function(){var t=220,cv=document.createElement('canvas'),lado=Math.min(img.width,img.height);cv.width=cv.height=t;
    cv.getContext('2d').drawImage(img,(img.width-lado)/2,(img.height-lado)/2,lado,lado,0,0,t,t);URL.revokeObjectURL(u);cb(cv.toDataURL('image/jpeg',.8))};
  img.onerror=function(){cb(null)};img.src=u;
};
P['familia-fotos']=function(){
  var c=cfg();
  if(!c.personas.length)return {volver:'#familia',html:'<h1>Fotos de su gente</h1><p>Primero apunte a su gente de confianza.</p><div class="pila"><a class="btn pri ancho" href="#cambiar-personas">Apuntar a su gente</a></div>'};
  return {volver:'#familia',html:'<h1>Fotos de su gente</h1><p>Con una foto, reconocerá a quién llama sin tener que leer.</p>'+
    '<div class="pila">'+c.personas.map(function(p,i){return '<div class="foto-fila">'+(p.foto?'<img src="'+p.foto+'" alt="" class="cara">':'<span class="cara inicial">'+esc(p.n.charAt(0).toUpperCase())+'</span>')+
      '<span class="foto-nombre"><b>'+esc(p.n)+'</b></span><label class="btn mini">📷 '+(p.foto?'Cambiar':'Poner foto')+'<input type="file" accept="image/*" data-i="'+i+'" hidden></label>'+(p.foto?'<button type="button" class="btn mini" data-quitar="'+i+'">Quitar</button>':'')+'</div>'}).join('')+'</div>'+
    '<p class="suave">Las fotos se quedan solo en este móvil.</p><div class="pila"><a class="btn pri ancho" href="#familia">✓ Listo</a></div>',
    luego:function(){
      app.onchange=function(e){var inp=e.target.closest('input[type=file]');if(!inp||!inp.files[0])return;reducirFoto(inp.files[0],function(d){if(d){guardarCfg(function(c){c.personas[+inp.dataset.i].foto=d});R.mostrar()}})};
      app.onclick=function(e){var q=e.target.closest('[data-quitar]');if(q&&R.seguro(q)){guardarCfg(function(c){delete c.personas[+q.dataset.quitar].foto});R.mostrar()}};
    }};
};
P['familia-cumples']=function(){
  var c=cfg(),l=c.cumples||[];
  return {volver:'#familia',html:'<h1>Cumpleaños de la familia</h1><p>El día antes y el mismo día saldrá un aviso en el inicio para que felicite.</p>'+
    (l.length?'<ul class="lista-grande">'+l.map(function(x,i){return '<li class="aviso-fila"><span>🎂 '+esc(x.f)+' · '+esc(x.n)+'</span><button type="button" class="btn mini" aria-label="Quitar '+esc(x.n)+'" data-quitar="'+i+'">Quitar</button></li>'}).join('')+'</ul>':'')+
    '<h2>Añadir un cumpleaños</h2><label for="cn">Nombre</label><input id="cn" maxlength="30" placeholder="Por ejemplo: Lucía" autocapitalize="words">'+
    '<div class="dos"><span><label for="cd">Día</label><input id="cd" type="number" min="1" max="31" inputmode="numeric" placeholder="15"></span><span><label for="cm">Mes</label><select id="cm">'+
      ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'].map(function(m,i){return '<option value="'+(i+1)+'">'+m+'</option>'}).join('')+'</select></span></div>'+
    '<div id="cmsg" aria-live="polite"></div><div class="pila"><button type="button" class="pri ancho" id="ok">＋ Añadir</button><a class="btn ancho" href="#familia">✓ Listo</a></div>',
    luego:function(){
      app.onclick=function(e){var q=e.target.closest('[data-quitar]');if(q&&R.seguro(q)){guardarCfg(function(c){c.cumples.splice(+q.dataset.quitar,1)});R.mostrar()}};
      $('ok').onclick=function(){var n=$('cn').value.trim(),d=+$('cd').value,m=+$('cm').value;
        if(!n||!(d>=1&&d<=31)){$('cmsg').innerHTML='<p class="aviso">Escriba el nombre y el día.</p>';return}
        guardarCfg(function(c){c.cumples=c.cumples||[];c.cumples.push({n:n,f:('0'+d).slice(-2)+'/'+('0'+m).slice(-2)})});R.mostrar()};
    }};
};
P['familia-pueblo']=function(){
  return {volver:'#familia',html:'<h1>Su pueblo</h1><p>Para enseñarle el tiempo de su pueblo o ciudad.</p>'+R.formLugar(),luego:function(){R.activarLugar();var g=R.guardar;R.guardar=function(c){g(c);R.guardar=g;if(c.lugar)setTimeout(function(){location.hash='#familia'},0)}}};
};
P['familia-ver']=function(){
  var c=cfg();
  return {volver:'#familia',html:'<h1>Cómo se ve y se oye</h1>'+
    '<h2>🔊 Voz</h2><div class="pila">'+
      '<button type="button" class="btn ancho opcion" id="auto" aria-pressed="'+!!c.vozAuto+'"><span class="ico" aria-hidden="true">'+(c.vozAuto?'✅':'⬜')+'</span><span><b>Leer cada pantalla en voz alta</b><small>Sin tener que tocar «Escuchar»</small></span></button></div>'+
    '<p>Velocidad de la voz:</p><div class="dos tres">'+[[.75,'🐢 Despacio'],[.9,'Normal'],[1.05,'🐇 Rápido']].map(function(v){return '<button type="button" class="btn" data-vel="'+v[0]+'" aria-pressed="'+((c.vozVel||.9)===v[0])+'">'+v[1]+'</button>'}).join('')+'</div>'+
    '<div class="pila"><button type="button" class="btn ancho" id="probar">🔊 Probar la voz</button></div>'+
    '<h2>🌓 Contraste</h2><div class="pila"><button type="button" class="btn ancho opcion" id="con" aria-pressed="'+!!c.contraste+'"><span class="ico" aria-hidden="true">'+(c.contraste?'✅':'⬜')+'</span><span><b>Más contraste</b><small>Letras más negras y bordes más marcados, para quien ve poco</small></span></button></div>'+
    '<div class="pila"><a class="btn pri ancho" href="#familia">✓ Listo</a></div>',
    luego:function(){
      $('auto').onclick=function(){guardarCfg(function(c){c.vozAuto=!c.vozAuto});R.mostrar()};
      $('con').onclick=function(){guardarCfg(function(c){c.contraste=!c.contraste});ponerContraste();R.mostrar()};
      app.onclick=function(e){var v=e.target.closest('[data-vel]');if(v){guardarCfg(function(c){c.vozVel=+v.dataset.vel});R.mostrar()}};
      $('probar').onclick=function(){R.decir('Hola. Así le leeré las cosas en El Rincón.')};
    }};
};
P['familia-app']=function(){
  return {volver:'#familia',html:'<h1>Ponerlo como una app</h1><p>Así tendrá el dibujo de El Rincón en la pantalla del móvil, como WhatsApp, y no tendrá que buscarlo.</p>'+
    (instalada()?'<p class="bien">✅ Ya está puesto como app en este móvil.</p>':
      aviso?'<div class="pila"><button type="button" class="pri ancho grande-btn" id="inst">📲 Ponerlo en la pantalla</button></div>':
      esIOS?'<ol class="pasos-lista"><li>Abra esta página con <b>Safari</b> (la brújula azul).</li><li>Toque el botón de <b>Compartir</b> (el cuadrado con una flecha hacia arriba ⬆️), abajo.</li><li>Baje y toque <b>«Añadir a pantalla de inicio»</b>.</li><li>Toque <b>«Añadir»</b>, arriba a la derecha.</li></ol>':
      '<ol class="pasos-lista"><li>Abra esta página con <b>Chrome</b>.</li><li>Toque los <b>tres puntitos ⋮</b> de arriba a la derecha.</li><li>Toque <b>«Añadir a pantalla de inicio»</b> o <b>«Instalar aplicación»</b>.</li><li>Toque <b>«Añadir»</b> o <b>«Instalar»</b>.</li></ol>')+
    '<p class="suave">Además, en Android podrá mandar un mensaje sospechoso directamente a El Rincón: en WhatsApp, abra la foto o captura del mensaje, toque «Compartir» y elija El Rincón: la leerá solo.</p>'+
    '<div class="pila"><a class="btn ancho" href="#familia">← Volver al panel</a></div>',
    luego:function(){if($('inst'))$('inst').onclick=function(){aviso.prompt();aviso.userChoice.then(function(){aviso=null;R.mostrar()})}}};
};
P['familia-enlace']=function(){
  var en=preparacion(false),todo=preparacion(true);
  return {volver:'#familia',html:'<h1>Pasar a otro móvil</h1>'+
    '<h2>📲 Prepararlo en su móvil y mandárselo</h2><p>Si lo ha preparado en <b>su</b> móvil, mande este enlace al móvil de su familiar. Al abrirlo, El Rincón saldrá ya preparado.</p>'+
    '<div class="pila"><a class="btn pri ancho" target="_blank" rel="noopener" href="'+esc('https://wa.me/?text='+encodeURIComponent('Te he preparado El Rincón 😊 Ábrelo aquí: '+en))+'">📲 Mandarlo por WhatsApp</a>'+
    '<button type="button" class="btn ancho" data-copiar="'+esc(en)+'">📋 Copiar el enlace</button></div>'+
    '<h2>💾 Copia de seguridad</h2><p>Con todo: estrellas, lecciones, avisos y recuerdos escritos. Guárdelo por si cambia de móvil.</p>'+
    '<div class="pila"><a class="btn ancho" target="_blank" rel="noopener" href="'+esc('https://wa.me/?text='+encodeURIComponent('Copia de seguridad de El Rincón (guárdala): '+todo))+'" data-copia="1">💾 Guardarla en WhatsApp</a>'+
    '<button type="button" class="btn ancho" data-copiar="'+esc(todo)+'" data-copia="1">📋 Copiar la copia</button></div>'+
    '<p class="suave">Las fotos y los audios no van en el enlace. Todo sigue guardado solo en los móviles, en ningún servidor.</p><div id="cmsg" aria-live="polite"></div>',
    luego:function(){app.onclick=function(e){if(e.target.closest('[data-copia]'))st.set('copiaF',Date.now());var b=e.target.closest('[data-copiar]');if(!b)return;
      (navigator.clipboard?navigator.clipboard.writeText(b.dataset.copiar):Promise.reject()).then(function(){$('cmsg').innerHTML='<p class="bien">✓ Copiado. Ahora péguelo donde quiera.</p>'}).catch(function(){prompt('Copie este enlace:',b.dataset.copiar)})}}};
};
var NOMBRES={inicio:'Inicio',jugar:'Jugar',refranes:'Refranes',parejas:'Parejas',sopa:'Sopa de letras',epoca:'Preguntas de antes','engano-juego':'¿Engaño o no?',fin:'Final de partida',
  llamar:'Llamar',engano:'¿Este mensaje es un timo?',resultado:'Resultado del mensaje',aprender:'Aprender (camino)',leccion:'Una lección',bien:'Lección terminada',
  noticias:'Noticias',noticia:'Leyendo noticias',radio:'Radio',tiempo:'El tiempo',recuerdos:'Contar mi vida',libro:'Libro de recuerdos',avisos:'Mis avisos',lupa:'Lupa',mas:'Más cosas',planta:'Su planta',familia:'Panel de la familia'};
P['familia-uso']=function(){
  var reg=st.get('registro',[]).filter(function(r){return r.h.indexOf('familia')!==0&&r.h.indexOf('cambiar-')!==0});
  var cuenta={},atasco={};
  reg.forEach(function(r,i){var n=NOMBRES[r.h]||r.h;cuenta[n]=(cuenta[n]||0)+1;if(r.s>=90&&['leccion','engano','sopa','parejas'].indexOf(r.h)>=0)atasco[n]=(atasco[n]||0)+1});
  var top=Object.keys(cuenta).sort(function(a,b){return cuenta[b]-cuenta[a]}).slice(0,8);
  var dias=st.get('diasUso',[]),op=st.get('opinion',null);
  var ult=reg.slice(-25).reverse();
  return {volver:'#familia',html:'<h1>Cómo lo usa</h1><p>Para saber qué le gusta y dónde se lía. Se guarda solo en este móvil.</p>'+
    '<ul class="lista-grande"><li>📅 Ha entrado <b>'+dias.length+'</b> '+(dias.length===1?'día':'días distintos')+'</li><li>⭐ Tiene <b>'+st.get('estrellas',0)+'</b> estrellas</li>'+
    (op?'<li>'+['','🙁 Dijo que no le gusta','😐 Dijo que le gusta regular','😀 Dijo que le gusta mucho'][op.v]+'</li>':'')+'</ul>'+
    (top.length?'<h2>Lo que más abre</h2><ul class="lista-grande">'+top.map(function(n){return '<li>'+esc(n)+': <b>'+cuenta[n]+'</b> veces</li>'}).join('')+'</ul>':'')+
    (Object.keys(atasco).length?'<h2>Donde puede que se líe</h2><p class="suave">Pantallas en las que estuvo más de minuto y medio:</p><ul class="lista-grande">'+Object.keys(atasco).map(function(n){return '<li>'+esc(n)+' ('+atasco[n]+')</li>'}).join('')+'</ul>':'')+
    (ult.length?'<details class="porque"><summary>Lo último que ha abierto</summary><ul>'+ult.map(function(r){var d=new Date(r.t);return '<li>'+d.toLocaleDateString('es-ES',{day:'numeric',month:'short'})+' '+d.toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'})+' · '+esc(NOMBRES[r.h]||r.h)+(r.s?' ('+(r.s<60?r.s+' s':Math.round(r.s/60)+' min')+')':'')+'</li>'}).join('')+'</ul></details>':'')+
    '<div class="pila"><button type="button" class="btn ancho suave-btn" id="borrar">Borrar este historial</button></div>',
    luego:function(){$('borrar').onclick=function(){if(!R.seguro(this))return;st.set('registro',[]);R.mostrar()}}};
};

/* ¿Toca recordar la copia de seguridad? Si ya hay cosas que perder y hace más de un mes (o nunca) */
var copiaVieja=function(){
  var hay=st.get('estrellas',0)>=10||Object.keys(st.get('vida',{})).length>0;
  var f=st.get('copiaF',0);return hay&&(!f||Date.now()-f>30*864e5);
};
/* El panel de la familia (amplía el que hay en rincon.js) */
var panelBase=P.familia;
P.familia=function(){
  var v=panelBase();if(!v||!R.esAyudante())return v;
  var c=cfg(),o=function(h,ico,t,x){return '<a class="btn opcion" href="'+h+'"><span class="ico" aria-hidden="true">'+ico+'</span><span><b>'+t+'</b><small>'+x+'</small></span></a>'};
  var n=(c.personas||[]).filter(function(p){return p.foto}).length,av=st.get('avisos',[]).length;
  var extra='<h2 style="margin-top:22px">Para hacerlo más suyo</h2><div class="pila">'+
    o('#familia-mensaje','💌','Un mensaje cariñoso',c.mensaje?esc(c.mensaje.slice(0,40))+(c.mensaje.length>40?'…':''):'Saldrá en su inicio')+
    o('#familia-fotos','📷','Fotos de su gente',n?n+' con foto':'Para reconocerles al llamar')+
    o('#familia-cumples','🎂','Cumpleaños de la familia',(c.cumples||[]).length?(c.cumples.length+' apuntados'):'Le avisará para felicitar')+
    o('#avisos-editar','💊','Pastillas y citas',av?av+' avisos':'Le recuerda tomarlas')+
    o('#familia-pueblo','📍','Su pueblo',c.lugar?esc(c.lugar.n):'Para el tiempo')+
    o('#familia-ver','🔊','Voz y contraste',(c.vozAuto?'Lee sola':'Lee al tocar «Escuchar»')+(c.contraste?' · Más contraste':''))+
    '</div><h2 style="margin-top:22px">Para el móvil</h2><div class="pila">'+
    o('#familia-app','📲','Ponerlo como una app',instalada()?'Ya está puesto':'Con su dibujo en la pantalla')+
    o('#familia-enlace','🔗','Pasar a otro móvil o hacer copia',copiaVieja()?'💾 Conviene hacer una copia de seguridad':'Prepararlo en su móvil y mandárselo')+
    o('#familia-uso','👀','Ver cómo lo usa','Qué le gusta y dónde se lía')+
    '</div>';
  if(copiaVieja())extra='<p class="nota-ayuda">💾 '+(st.get('copiaF',0)?'Hace más de un mes que no se hace':'Todavía no se ha hecho')+' una copia de seguridad. Si se borra el navegador o cambia de móvil, se perderían sus estrellas y recuerdos. <a href="#familia-enlace">Hacerla ahora</a>.</p>'+extra;
  v.html=v.html.replace('<div class="pila"><a class="btn pri ancho" href="#inicio">✓ Terminar',extra+'<div class="pila"><a class="btn pri ancho" href="#inicio">✓ Terminar');
  return v;
};
/* Las pantallas del panel también piden ser el familiar */
['familia-mensaje','familia-fotos','familia-cumples','familia-pueblo','familia-ver','familia-app','familia-enlace','familia-uso'].forEach(function(k){
  var f=P[k];P[k]=function(){if(!R.esAyudante()){location.replace('#familia');return null}return f()};
});
})();
