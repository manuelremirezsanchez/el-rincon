/* El Rincón — Juegos: Refranes, Parejas, ¿Engaño o no?, Sopa de letras, Preguntas de antes, Adivina la palabra, Cuentas de la compra, Brisca y Dominó.
   También la planta que crece con las estrellas y lo que se desbloquea con ellas. */
(function(){
'use strict';
var R=window.R,P=R.P,st=R.st,esc=R.esc,$=R.$;
var D=window.RINCON||{};

/* ---------- Ayudas ---------- */
var barajar=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a};
var diaDelAno=function(){var d=new Date(),i=new Date(d.getFullYear(),0,0);return Math.floor((d-i)/864e5)};
var estrellas=function(){return st.get('estrellas',0)};
var veces=function(j){return (st.get('partidas',{})[j])||0};
var sumarVez=function(j){var p=st.get('partidas',{});p[j]=(p[j]||0)+1;st.set('partidas',p)};

/* La planta: crece con las estrellas, que nunca se pierden */
var PLANTA=[{min:0,e:'🌱',t:'Una semillita'},{min:10,e:'🌿',t:'Una plantita'},{min:30,e:'🌷',t:'Un tulipán'},{min:60,e:'🌻',t:'Un girasol'},{min:120,e:'🌳',t:'Un árbol'},{min:250,e:'🌸',t:'Un árbol en flor'}];
var planta=function(n){n=n==null?estrellas():n;var p=PLANTA[0];PLANTA.forEach(function(x){if(n>=x.min)p=x});return p};
var siguientePlanta=function(n){for(var i=0;i<PLANTA.length;i++)if(PLANTA[i].min>n)return PLANTA[i];return null};

/* Los juegos y cuándo se abren (con estrellas, que se ganan jugando o aprendiendo) */
var JUEGOS=[
  {id:'brisca',  t:'Brisca',x:'Contra el móvil, como en el bar',ico:'🂡',g:'baraja',col:'ciruela',c:'#8e3b7a',abre:0},
  {id:'domino',  t:'Dominó',x:'Contra el móvil, fichas grandes',ico:'🁫',g:'domino',col:'pizarra',c:'#4a6074',abre:0},
  {id:'refranes',t:'Refranes',x:'Termine el refrán',ico:'💬',g:'refranes',col:'terra',c:'#c2410c',abre:0},
  {id:'parejas', t:'Parejas', x:'Encuentre las dos iguales',ico:'🃏',g:'jugar',col:'azul',c:'#2a6bc0',abre:0},
  {id:'engano-juego',t:'¿Engaño o no?',x:'Adivine si es un engaño',ico:'🕵️',g:'engano',col:'miel',c:'#c8102e',abre:0},
  {id:'sopa',    t:'Sopa de letras',x:'Busque las palabras',ico:'🔤',g:'sopa',col:'verde',c:'#1f7a42',abre:10},
  {id:'epoca',   t:'Preguntas de antes',x:'¿Se acuerda de…?',ico:'📻',g:'radio',col:'lavanda',c:'#6b4fb3',abre:20},
  {id:'palabra', t:'Adivina la palabra',x:'Letra a letra, con una pista',ico:'🔤',g:'palabra',col:'turquesa',c:'#13827c',abre:15},
  {id:'cuentas', t:'Cuentas de la compra',x:'¿Cuánto es todo?',ico:'🧺',g:'cesta',col:'naranja',c:'#c45f0e',abre:25}
];
R.planta=planta;R.JUEGOS=JUEGOS;

/* (13/12/2026: Manuel pidió quitar del inicio la tira de la planta y las estrellas; se siguen viendo en Jugar) */

/* ---------- Menú de juegos ---------- */
P.jugar=function(){
  var n=estrellas(),r=D.refranes||[],hoy=r[diaDelAno()%r.length]||['',''];
  return {volver:'#inicio',html:
    '<h1>Jugar</h1>'+
    (n>0?'<a class="btn ancho marcador" href="#planta">🌻 Su planta <span>⭐ '+n+'</span></a>':'')+
    /* Solo se ven los juegos que ya puede abrir: los cerrados confundían (salen solos al ganar estrellas) */
    '<div class="juegos">'+JUEGOS.filter(function(j){return n>=j.abre}).map(function(j){
      return '<a class="juego" style="--c:'+j.c+';--o:var(--'+j.col+');--oc:var(--'+j.col+'-c)" href="#'+j.id+'"><span class="bola" aria-hidden="true"><svg class="glifo" viewBox="0 0 24 24"><use href="#g-'+j.g+'" xlink:href="#g-'+j.g+'"/></svg></span><span><b>'+esc(j.t)+'</b><small>'+esc(j.x)+'</small></span></a>';
    }).join('')+'</div>'+
    '<button type="button" class="hoy-tarjeta refran-dia" id="rdia"><p class="paso">El refrán de hoy</p><h2>«'+esc(hoy[0])+'…»</h2><p id="rfin" class="suave">Toque para ver cómo termina</p></button>'+
    (JUEGOS.some(function(j){return n<j.abre})?'<p class="suave centro">Jugando se ganan estrellas ⭐ y se abren juegos nuevos.</p>':'<p class="suave centro">Las estrellas se ganan jugando y aprendiendo. Nunca se pierden.</p>'),
    luego:function(){$('rdia').onclick=function(){$('rfin').className='lee';$('rfin').innerHTML='<b>«'+esc(hoy[0])+', '+esc(hoy[1])+'»</b>'}}};
};

/* ---------- Final de partida (común a todos los juegos) ---------- */
var fin=null;
var terminar=function(juego,aciertos,total,texto){
  sumarVez(juego);
  var perfecto=aciertos===total,gan=2+(perfecto?1:0);
  var antes=estrellas();R.ganar(gan);R.marcarDia();
  fin={juego:juego,aciertos:aciertos,total:total,gan:gan,antes:antes,texto:texto};
  location.hash='#fin';
};
P.fin=function(){
  if(!fin){location.replace('#jugar');return null}
  var f=fin,n=estrellas(),p=planta(n),creció=planta(f.antes).e!==p.e;
  var abierto=JUEGOS.filter(function(j){return j.abre>f.antes&&j.abre<=n})[0];
  var j=JUEGOS.filter(function(x){return x.id===f.juego})[0];
  var reto='¡He jugado a '+j.t+' en El Rincón'+(f.total>1?' y he acertado '+f.aciertos+' de '+f.total:'')+'! ¿A que no me ganas? 😄 '+R.WEB;
  /* A veces, una pregunta rápida de «¿Esto es un engaño?» (como mucho una vez al día) */
  var preg=null;
  if(f.juego!=='engano-juego'&&st.get('engDia','')!==R.hoyK()&&(D.enganos||[]).length){preg=D.enganos[diaDelAno()%D.enganos.length]}
  return {volver:'#jugar',html:
    '<div class="fiesta"><div class="estrellas-fiesta" aria-hidden="true">'+'<span>⭐</span>'.repeat(f.gan)+'</div>'+
    '<h1>'+(f.aciertos===f.total?'¡Perfecto!':f.aciertos>=f.total/2?'¡Muy bien!':'¡Bien jugado!')+'</h1>'+
    (f.texto?'<p>'+esc(f.texto)+'</p>':'')+
    '<p>Ha ganado '+f.gan+' estrellas. Ya tiene '+n+' ⭐</p>'+
    (creció?'<p class="bien">'+p.e+' ¡Su planta ha crecido! Ahora es '+p.t.toLowerCase()+'.</p>':'')+
    (abierto?'<p class="bien">🔓 ¡Ha abierto un juego nuevo: <b>'+esc(abierto.t)+'</b>!</p>':'')+'</div>'+
    (preg?'<div class="hoy-tarjeta preg-engano" id="pe"><p class="paso">Una pregunta rápida</p><h2>¿Esto es un engaño?</h2><div class="burbuja">'+esc(preg[0])+'</div>'+
      '<div class="dos"><button type="button" class="btn" data-pe="1">Sí, es un engaño</button><button type="button" class="btn" data-pe="0">No, es normal</button></div>'+
      '<button type="button" class="enlace" data-pe="x">Saltar</button><div id="pe-r" aria-live="polite"></div></div>':'')+
    '<div class="pila"><a class="btn pri ancho grande-btn" href="#'+f.juego+'" id="otra">🔁 Jugar otra vez</a>'+
    '<a class="btn ancho" target="_blank" rel="noopener" href="'+esc(R.whatsapp(reto))+'">📲 Retar a un amigo</a>'+
    '<a class="btn ancho" href="#jugar">Otros juegos</a></div>',
    luego:function(){
      $('otra').onclick=function(e){if(location.hash==='#'+f.juego){e.preventDefault();R.mostrar()}};
      if(preg)$('pe').onclick=function(e){
        var b=e.target.closest('[data-pe]');if(!b)return;
        st.set('engDia',R.hoyK());
        if(b.dataset.pe==='x'){$('pe').hidden=true;return}
        var ok=(b.dataset.pe==='1')===preg[1];
        if(ok)R.ganar(1);
        $('pe').querySelectorAll('[data-pe]').forEach(function(x){x.disabled=true});
        $('pe-r').innerHTML='<p class="'+(ok?'bien':'aviso')+'">'+(ok?'✅ ¡Muy bien! +1 ⭐ ':'Casi. ')+(preg[1]?'Sí, es un engaño. ':'Es un mensaje normal. ')+esc(preg[2])+'</p>';
      };
    }};
};

/* ---------- Preguntas con opciones (Refranes, ¿Engaño o no?, Preguntas de antes) ---------- */
var ronda=null;
var empezarRonda=function(juego,preguntas){ronda={juego:juego,qs:preguntas,i:0,bien:0,resp:null}};
var pantallaPregunta=function(titulo,volver){
  var q=ronda.qs[ronda.i],tot=ronda.qs.length;
  return {volver:volver||'#jugar',html:
    '<p class="paso">'+esc(titulo)+' · '+(ronda.i+1)+' de '+tot+'</p>'+
    '<div class="barra-progreso"><span style="width:'+Math.round(ronda.i/tot*100)+'%"></span></div>'+
    (q.burbuja?'<div class="burbuja grande">'+esc(q.burbuja)+'</div>':'')+
    '<h1 class="centro pregunta-juego">'+esc(q.q)+'</h1>'+
    '<div class="pila opciones" id="ops">'+q.o.map(function(o,k){return '<button type="button" class="btn ancho grande-btn op" data-k="'+k+'">'+esc(o)+'</button>'}).join('')+'</div>'+
    '<div id="res" aria-live="polite"></div>',
    luego:function(){
      $('ops').onclick=function(e){
        var b=e.target.closest('[data-k]');if(!b||ronda.resp!=null)return;
        var k=+b.dataset.k,ok=k===q.c;ronda.resp=k;if(ok)ronda.bien++;
        $('ops').querySelectorAll('.op').forEach(function(x,i){x.disabled=true;if(i===q.c)x.classList.add('acierto');else x.classList.add('fallo');if(i===k)x.classList.add('elegida')});
        var ult=ronda.i===tot-1;
        $('res').innerHTML='<div class="'+(ok?'bien':'aviso')+' grande-res"><b>'+(ok?'✅ ¡Muy bien!':'Casi…')+'</b> '+esc(q.e||'')+'</div>'+
          '<div class="pila"><button type="button" class="pri ancho grande-btn" id="sig">'+(ult?'Terminar ✓':'Siguiente →')+'</button></div>';
        $('sig').onclick=function(){
          if(ult){terminar(ronda.juego,ronda.bien,tot);return}
          ronda.i++;ronda.resp=null;R.mostrar();
        };
        $('sig').scrollIntoView({behavior:'smooth',block:'center'});
      };
    }};
};

/* Refranes: se muestra el principio y se elige el final entre 3 */
P.refranes=function(){
  if(!ronda||ronda.juego!=='refranes'||ronda.terminada){
    var todos=D.refranes||[];
    var elegidos=barajar(todos).slice(0,5);
    empezarRonda('refranes',elegidos.map(function(r){
      var otros=barajar(todos.filter(function(x){return x[1]!==r[1]})).slice(0,2).map(function(x){return x[1]});
      var o=barajar([r[1]].concat(otros));
      return {q:'«'+r[0]+'…»',o:o.map(function(x){return '…'+x}),c:o.indexOf(r[1]),e:'«'+r[0]+', '+r[1]+'».'};
    }));
  }
  return pantallaPregunta('Refranes');
};
/* Preguntas de antes */
P.epoca=function(){
  if(estrellas()<20){location.replace('#jugar');return null}
  if(!ronda||ronda.juego!=='epoca'||ronda.terminada){
    empezarRonda('epoca',barajar(D.epoca||[]).slice(0,5).map(function(q){var o=barajar(q.o);return {q:q.q,o:o,c:o.indexOf(q.o[0]),e:q.e}}));
  }
  return pantallaPregunta('Preguntas de antes');
};
/* ¿Engaño o no? */
P['engano-juego']=function(){
  if(!ronda||ronda.juego!=='engano-juego'||ronda.terminada){
    empezarRonda('engano-juego',barajar(D.enganos||[]).slice(0,5).map(function(m){return {burbuja:m[0],q:'¿Esto es un engaño?',o:['🚨 Sí, es un engaño','👍 No, es normal'],c:m[1]?0:1,e:m[2]}}));
  }
  return pantallaPregunta('¿Engaño o no?');
};
/* Cuentas de la compra: 5 cuentas sencillas (multiplicar, sumar y la vuelta) */
var euros=function(n){n=Math.round(n*100)/100;return (n%1?n.toFixed(2).replace('.',','):String(n))+'\u00a0€'};
var cuenta=function(tipo){
  var C=D.compra||{kilos:[],cosas:[]},q,r,e;
  if(tipo===0){var k=barajar(C.kilos)[0],n=2+Math.floor(Math.random()*3);
    q='¿Cuánto cuestan '+n+' kilos de '+k[0]+', a '+euros(k[1])+' el kilo?';r=n*k[1];e=n+' × '+euros(k[1])+' = '+euros(r)+'.'}
  else if(tipo===1){var c=barajar(C.cosas).slice(0,2);
    q='Compra '+c[0][0]+' ('+euros(c[0][1])+') y '+c[1][0]+' ('+euros(c[1][1])+'). ¿Cuánto es todo?';r=c[0][1]+c[1][1];e=euros(c[0][1])+' + '+euros(c[1][1])+' = '+euros(r)+'.'}
  else{var o=barajar(C.cosas.filter(function(x){return x[1]<10}))[0],b=o[1]<5?5:10;
    q='Compra '+o[0]+' de '+euros(o[1])+' y paga con un billete de '+b+'\u00a0€. ¿Cuánto le devuelven?';r=b-o[1];e=b+'\u00a0€ − '+euros(o[1])+' = '+euros(r)+'.'}
  var malas=barajar([r+0.5,r-0.5,r+1,r-1,r+2].filter(function(x){return x>0})).slice(0,2);
  var ops=barajar([r].concat(malas));
  return {q:q,o:ops.map(euros),c:ops.indexOf(r),e:e};
};
P.cuentas=function(){
  if(!ronda||ronda.juego!=='cuentas'||ronda.terminada)empezarRonda('cuentas',barajar([0,0,1,1,2]).map(cuenta));
  return pantallaPregunta('Cuentas de la compra');
};

/* Al salir de una partida a medias se empieza de nuevo la próxima vez */
window.addEventListener('hashchange',function(){if(ronda&&location.hash!=='#'+ronda.juego)ronda.terminada=true});

/* ---------- Adivina la palabra: 3 palabras con pista; cada fallo quita un pétalo a la flor (6 pétalos) ---------- */
var sinTilde=function(l){return l.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/N\u0303/g,'Ñ')};
var TECLAS='ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');
var adivina=null;
var flor=function(quedan){
  var o='';for(var i=0;i<6;i++){var a=i*60;o+='<ellipse cx="32" cy="16" rx="8" ry="13" transform="rotate('+a+' 32 32)" class="'+(i<quedan?'petalo':'petalo caido')+'"/>'}
  return '<svg class="flor" viewBox="0 0 64 64" aria-hidden="true">'+o+'<circle cx="32" cy="32" r="8" class="centro-flor"/></svg>';
};
P.palabra=function(){
  if(!adivina||adivina.terminada){adivina={ps:barajar(D.palabras||[]).slice(0,3),i:0,bien:0}}
  var A=adivina,p=A.ps[A.i];
  if(!A.usadas)A.usadas=[];
  var letras=p[0].split(''),hecha=letras.every(function(l){return A.usadas.indexOf(sinTilde(l))>=0});
  var fallos=A.usadas.filter(function(l){return letras.map(sinTilde).indexOf(l)<0}).length,perdida=fallos>=6;
  var ult=A.i===A.ps.length-1,acabada=hecha||perdida;
  return {volver:'#jugar',html:
    '<p class="paso">Adivina la palabra · '+(A.i+1)+' de '+A.ps.length+'</p>'+
    '<div class="barra-progreso"><span style="width:'+Math.round(A.i/A.ps.length*100)+'%"></span></div>'+
    '<div class="adivina-cab">'+flor(6-fallos)+'<p class="pista"><small>Pista</small>'+esc(p[1])+'</p></div>'+
    '<p class="huecos" style="--n:'+letras.length+'"><span class="sr">'+(acabada?esc(p[0]):'Palabra de '+letras.length+' letras')+'</span>'+letras.map(function(l){var v=acabada||A.usadas.indexOf(sinTilde(l))>=0;return '<span aria-hidden="true" class="hueco'+(v?' vista':'')+(perdida&&A.usadas.indexOf(sinTilde(l))<0?' falta':'')+'">'+(v?esc(l):'')+'</span>'}).join('')+'</p>'+
    (acabada?
      '<div class="'+(hecha?'bien':'aviso')+' grande-res"><b>'+(hecha?'¡Muy bien!':'Casi…')+'</b> Era «'+esc(p[0].charAt(0)+p[0].slice(1).toLowerCase())+'».</div>'+
      '<div class="pila"><button type="button" class="pri ancho grande-btn" id="sig">'+(ult?'Terminar':'Siguiente palabra')+'</button></div>':
      '<p class="suave centro">Toque una letra. '+(fallos?'Le quedan '+(6-fallos)+' pétalos.':'Tiene 6 pétalos: cada fallo quita uno.')+'</p>'+
      '<div class="teclado" id="tec">'+TECLAS.map(function(l){var u=A.usadas.indexOf(l)>=0,esta=letras.map(sinTilde).indexOf(l)>=0;
        return '<button type="button" class="tecla'+(u?(esta?' acierto':' fallo'):'')+'" data-l="'+l+'"'+(u?' disabled':'')+'>'+l+'</button>'}).join('')+'</div>'),
    luego:function(){
      if($('tec'))$('tec').onclick=function(e){var b=e.target.closest('[data-l]');if(!b||b.disabled)return;A.usadas.push(b.dataset.l);
        /* Se repinta sin cambiar de pantalla (sin fundido ni subir arriba) */
        var v=P.palabra();R.app.innerHTML=v.html;v.luego()};
      if($('sig')){$('sig').onclick=function(){
        if(hecha)A.bien++;
        if(ult){A.terminada=true;terminar('palabra',A.bien,A.ps.length,'Ha acertado '+A.bien+' de '+A.ps.length+' palabras.');return}
        A.i++;A.usadas=[];R.mostrar()};
        $('sig').scrollIntoView({block:'center'})}
    }};
};
window.addEventListener('hashchange',function(){if(adivina&&location.hash!=='#palabra')adivina.terminada=true});

/* ---------- Brisca contra el móvil (17/12/2026) ----------
   Reglas de dos jugadores: 40 cartas, 3 en la mano, triunfo boca arriba (es la última carta que se roba).
   No hay que seguir el palo. Gana la baza la carta más alta del palo que salió, o un triunfo.
   Puntos: As 11, Tres 10, Rey 4, Caballo 3, Sota 2. Gana quien pase de 60. El móvil juega sencillo. */
var PALOS=['oros','copas','espadas','bastos'];
var NUMS=[1,2,3,4,5,6,7,10,11,12];
var ORDEN_B=[2,4,5,6,7,10,11,12,3,1]; /* de menos a más fuerte */
var PUNTOS_B={1:11,3:10,12:4,11:3,10:2};
var NOMBRE_B={1:'As',2:'Dos',3:'Tres',4:'Cuatro',5:'Cinco',6:'Seis',7:'Siete',10:'Sota',11:'Caballo',12:'Rey'};
var pts=function(c){return PUNTOS_B[c.n]||0};
var fuerza=function(c){return ORDEN_B.indexOf(c.n)};
var nombreCarta=function(c){return (c.n===10?'la ':'el ')+NOMBRE_B[c.n].toLowerCase()+' de '+c.p};
var DIBUJO_PALO={
  oros:'<circle cx="20" cy="20" r="14" fill="#e0a722" stroke="#1f1b16" stroke-width="2.5"/><circle cx="20" cy="20" r="8" fill="none" stroke="#1f1b16" stroke-width="2"/><circle cx="20" cy="20" r="2.5" fill="#1f1b16"/>',
  copas:'<path d="M9 7h22c0 9-4 14-11 15-7-1-11-6-11-15z" fill="#c8102e" stroke="#1f1b16" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 22v8M13 34h14" stroke="#1f1b16" stroke-width="3" stroke-linecap="round"/><path d="M15 31h10l1 3H14z" fill="#c8102e" stroke="#1f1b16" stroke-width="2" stroke-linejoin="round"/>',
  espadas:'<path d="M20 3l3.5 5v19h-7V8z" fill="#7fb2e0" stroke="#1f1b16" stroke-width="2.2" stroke-linejoin="round"/><path d="M11 27h18" stroke="#1d74bf" stroke-width="4" stroke-linecap="round"/><path d="M20 29v6" stroke="#1f1b16" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="37" r="2" fill="#1d74bf"/>',
  bastos:'<path d="M15 36c-1-9 1-20 4-31 2-1 5-1 6 1-1 11-2 21-4 30z" fill="#4f9a3c" stroke="#1f1b16" stroke-width="2.2" stroke-linejoin="round"/><circle cx="20" cy="13" r="2" fill="#1f1b16"/><circle cx="19" cy="22" r="2" fill="#1f1b16"/><circle cx="18.5" cy="30" r="2" fill="#1f1b16"/>'
};
var palo=function(p){return '<svg class="cb-palo" viewBox="0 0 40 40" aria-hidden="true">'+DIBUJO_PALO[p]+'</svg>'};
var carta=function(c,extra){return '<span class="carta-b palo-'+c.p+(extra||'')+'"><span class="cb-num">'+c.n+'</span>'+palo(c.p)+'<span class="cb-nom">'+NOMBRE_B[c.n]+'<br>de '+c.p+'</span></span>'};
var B=null;
var nuevaBrisca=function(){
  var m=[];PALOS.forEach(function(p){NUMS.forEach(function(n){m.push({p:p,n:n})})});m=barajar(m);
  var b={mazo:m,y:m.splice(0,3),m:m.splice(0,3),mesa:[],py:0,pm:0,turno:'y',bloq:false,msg:'Le toca a usted. Toque una carta para echarla.',id:Math.random()};
  b.triunfo=b.mazo.shift();b.mazo.push(b.triunfo);
  return b;
};
var esTri=function(c){return c.p===B.triunfo.p};
/* ¿Gana la segunda carta a la primera? */
var ganaSegunda=function(c1,c2){if(c1.p===c2.p)return fuerza(c2)>fuerza(c1);return esTri(c2)};
var coste=function(c){return (esTri(c)?20:0)+pts(c)+fuerza(c)/100};
var menor=function(l){return l.slice().sort(function(a,b){return coste(a)-coste(b)})[0]};
var eligeMovil=function(){
  var mano=B.m;
  if(!B.mesa.length)return menor(mano);
  var L=B.mesa[0].c,gan=mano.filter(function(c){return ganaSegunda(L,c)});
  var mismo=gan.filter(function(c){return c.p===L.p&&!esTri(c)});
  if(mismo.length)return menor(mismo);
  if(gan.length&&pts(L)>=10)return menor(gan);
  if(gan.length&&pts(L)>=3&&B.mazo.length<8)return menor(gan);
  return menor(mano);
};
var pintaBrisca=function(){if(location.hash!=='#brisca'||!B)return;var v=P.brisca();R.app.innerHTML=v.html;v.luego()};
var luegoB=function(f,ms){var id=B.id;setTimeout(function(){if(B&&B.id===id&&location.hash==='#brisca')f()},ms)};
var echar=function(quien,c){var mano=B[quien];mano.splice(mano.indexOf(c),1);B.mesa.push({q:quien,c:c})};
var juegaMovil=function(){
  var c=eligeMovil();echar('m',c);
  B.msg='El móvil echa '+nombreCarta(c)+'.';
  if(B.mesa.length===1){B.turno='y';B.bloq=false;B.msg+=' Le toca a usted.'}
  pintaBrisca();
  if(B.mesa.length===2)luegoB(resolver,1100);
};
var resolver=function(){
  var a=B.mesa[0],b=B.mesa[1],gana=ganaSegunda(a.c,b.c)?b.q:a.q,n=pts(a.c)+pts(b.c);
  if(gana==='y')B.py+=n;else B.pm+=n;
  B.msg=(gana==='y'?'¡Se la lleva usted!':'Se la lleva el móvil.')+(n?' '+n+' puntos.':' Sin puntos.');
  B.ganaBaza=gana;pintaBrisca();
  luegoB(function(){
    B.mesa=[];B.ganaBaza=null;
    if(B.mazo.length){var o=gana==='y'?'m':'y';B[gana].push(B.mazo.shift());B[o].push(B.mazo.shift())}
    if(!B.y.length&&!B.m.length){
      var t=B.py>60?'Ha ganado usted: '+B.py+' a '+B.pm+'.':B.pm>60?'Ha ganado el móvil: '+B.pm+' a '+B.py+'. ¡La próxima es suya!':'Empate a 60.';
      B.terminada=true;terminar('brisca',B.py>60?1:0,1,t);return;
    }
    B.turno=gana;
    if(gana==='m'){B.bloq=true;B.msg='Sale el móvil…';pintaBrisca();luegoB(juegaMovil,900)}
    else{B.bloq=false;B.msg='Sale usted. Toque una carta.';pintaBrisca()}
  },1900);
};
P.brisca=function(){
  if(!B||B.terminada)B=nuevaBrisca();
  var dorsos='';for(var i=0;i<B.m.length;i++)dorsos+='<span class="dorso-b"></span>';
  var mesa=B.mesa.map(function(x){return '<div class="en-mesa"><small>'+(x.q==='y'?'Usted':'El móvil')+'</small>'+carta(x.c,B.ganaBaza&&B.ganaBaza===x.q?' gana':'')+'</div>'}).join('');
  return {volver:'#jugar',html:
    '<div class="brisca">'+
    '<div class="b-arriba"><div class="b-tri">'+carta(B.triunfo,' mini')+'<p>Triunfo<b>'+B.triunfo.p+'</b></p></div>'+
      '<div class="b-marcador"><p>Usted <b>'+B.py+'</b></p><p>Móvil <b>'+B.pm+'</b></p></div></div>'+
    '<div class="b-rival"><span class="sr">El móvil tiene '+B.m.length+' cartas.</span>'+dorsos+'<small>'+(B.mazo.length?'Quedan '+B.mazo.length+' en el mazo':'Ya no quedan en el mazo')+'</small></div>'+
    '<div class="b-mesa">'+(mesa||'<p class="suave">La mesa</p>')+'</div>'+
    '<p class="b-msg" aria-live="polite">'+esc(B.msg)+'</p>'+
    '<div class="b-mano" id="mano">'+B.y.map(function(c,i){return '<button type="button" class="b-boton" data-i="'+i+'"'+(B.bloq||B.turno!=='y'?' disabled':'')+'>'+carta(c,esTri(c)?' es-tri':'')+(esTri(c)?'<span class="sr">, es triunfo</span>':'')+'</button>'}).join('')+'</div>'+
    '</div>'+
    '<details class="porque"><summary>¿Cómo se juega?</summary><p>Cada uno echa una carta. Se lleva la baza la más alta del palo que salió primero, o un triunfo. No hace falta seguir el palo.</p><p>Valen: As 11, Tres 10, Rey 4, Caballo 3, Sota 2. Las demás, nada. Gana quien pase de 60 puntos.</p></details>',
    luego:function(){
      $('mano').onclick=function(e){
        var bt=e.target.closest('[data-i]');if(!bt||B.bloq||B.turno!=='y')return;
        var c=B.y[+bt.dataset.i];B.bloq=true;echar('y',c);
        if(B.mesa.length===1){B.msg='Ha echado '+nombreCarta(c)+'. Piensa el móvil…';B.turno='m';pintaBrisca();luegoB(juegaMovil,900)}
        else{B.msg='Ha echado '+nombreCarta(c)+'.';pintaBrisca();luegoB(resolver,700)}
      };
    }};
};
window.addEventListener('hashchange',function(){if(B&&location.hash!=='#brisca')B.terminada=true});

/* ---------- Dominó contra el móvil (17/12/2026) ----------
   28 fichas, 7 para cada uno y el resto al pozo. Empieza quien tenga el doble más alto (se pone solo).
   Si no puede poner, roba del pozo; si está vacío, pasa. Gana quien se quede sin fichas;
   si se cierra (nadie puede), gana quien sume menos puntos. El móvil suelta primero las fichas que más suman. */
var PUNTOS_PIPS={0:[],1:[[1,1]],2:[[0,0],[2,2]],3:[[0,0],[1,1],[2,2]],4:[[0,0],[2,0],[0,2],[2,2]],5:[[0,0],[2,0],[1,1],[0,2],[2,2]],6:[[0,0],[0,1],[0,2],[2,0],[2,1],[2,2]]};
var mitad=function(n,ox,oy){return PUNTOS_PIPS[n].map(function(q){return '<circle cx="'+(ox+5+q[0]*5)+'" cy="'+(oy+5+q[1]*5)+'" r="1.8"/>'}).join('')};
var ficha=function(f,horiz,extra){
  var a=f[0],b=f[1];
  return horiz?
    '<svg class="ficha horiz'+(extra||'')+'" viewBox="0 0 40 20" role="img" aria-label="'+a+' y '+b+'"><rect x="1" y="1" width="38" height="18" rx="3"/><path d="M20 3v14"/>'+mitad(a,.5,0)+mitad(b,19.5,0)+'</svg>':
    '<svg class="ficha'+(extra||'')+'" viewBox="0 0 20 40" role="img" aria-label="'+a+' y '+b+'"><rect x="1" y="1" width="18" height="38" rx="3"/><path d="M3 20h14"/>'+mitad(a,0,.5)+mitad(b,0,19.5)+'</svg>';
};
var NUM_NOMBRE=['blanca','uno','dos','tres','cuatro','cinco','seis'];
var nombreFicha=function(f){return f[0]===f[1]?(f[0]===0?'la blanca doble':'el '+NUM_NOMBRE[f[0]]+' doble'):'la ficha de '+NUM_NOMBRE[f[0]]+' y '+NUM_NOMBRE[f[1]]};
var DM=null;
var sumaF=function(l){return l.reduce(function(t,f){return t+f[0]+f[1]},0)};
var extremos=function(){return [DM.mesa[0][0],DM.mesa[DM.mesa.length-1][1]]};
var cabe=function(f){if(!DM.mesa.length)return true;var e=extremos();return f.indexOf(e[0])>=0||f.indexOf(e[1])>=0};
var poner=function(f,lado){ /* lado: 'i' izquierda, 'd' derecha */
  var e=extremos();
  if(lado==='i'){DM.mesa.unshift(f[1]===e[0]?[f[0],f[1]]:[f[1],f[0]])}
  else{DM.mesa.push(f[0]===e[1]?[f[0],f[1]]:[f[1],f[0]])}
};
var ladosPosibles=function(f){var e=extremos(),l=[];if(f.indexOf(e[0])>=0)l.push('i');if(f.indexOf(e[1])>=0)l.push('d');return l};
var nuevoDomino=function(){
  var t=[];for(var a=0;a<=6;a++)for(var b=a;b<=6;b++)t.push([a,b]);t=barajar(t);
  var d={y:t.splice(0,7),m:t.splice(0,7),pozo:t,mesa:[],pasa:0,bloq:false,id:Math.random(),elige:null};
  /* Sale el doble más alto (si nadie tiene dobles, la ficha que más suma) */
  var mejor=null,quien=null;
  ['y','m'].forEach(function(q){d[q].forEach(function(f){var v=(f[0]===f[1]?100:0)+f[0]+f[1];if(!mejor||v>mejor.v){mejor={f:f,v:v};quien=q}})});
  d[quien].splice(d[quien].indexOf(mejor.f),1);d.mesa.push(mejor.f);
  d.turno=quien==='y'?'m':'y';
  d.msg=(quien==='y'?'Usted tenía':'El móvil tenía')+' '+nombreFicha(mejor.f)+' y ya está en la mesa. '+(quien==='y'?'Ahora juega el móvil.':'Le toca a usted.');
  return d;
};
var pintaDomino=function(){if(location.hash!=='#domino'||!DM)return;var v=P.domino();R.app.innerHTML=v.html;v.luego()};
var luegoD=function(f,ms){var id=DM.id;setTimeout(function(){if(DM&&DM.id===id&&location.hash==='#domino')f()},ms)};
var acabarDomino=function(){
  var gana=!DM.y.length?'y':!DM.m.length?'m':sumaF(DM.y)<sumaF(DM.m)?'y':sumaF(DM.m)<sumaF(DM.y)?'m':null;
  var t=!DM.y.length?'¡Se ha quedado sin fichas! Ha ganado usted.':!DM.m.length?'El móvil se ha quedado sin fichas. ¡La próxima es suya!':
    'El juego se ha cerrado. Usted suma '+sumaF(DM.y)+' y el móvil '+sumaF(DM.m)+'. '+(gana==='y'?'Gana usted, que suma menos.':gana==='m'?'Gana el móvil, que suma menos.':'Empate.');
  DM.terminada=true;terminar('domino',gana==='y'?1:0,1,t);
};
var siguienteTurno=function(quien){
  if(!DM.y.length||!DM.m.length||DM.pasa>=2){acabarDomino();return}
  DM.turno=quien;
  if(quien==='m'){DM.bloq=true;pintaDomino();luegoD(juegaMovilD,1000)}
  else{DM.bloq=false;pintaDomino()}
};
var juegaMovilD=function(){
  var robadas=0;
  while(!DM.m.some(cabe)&&DM.pozo.length){DM.m.push(DM.pozo.shift());robadas++}
  var pos=DM.m.filter(cabe).sort(function(a,b){return (b[0]+b[1])-(a[0]+a[1])});
  var antes=robadas?'El móvil ha robado '+(robadas===1?'una ficha':robadas+' fichas')+'. ':'';
  if(!pos.length){DM.pasa++;DM.msg=antes+'El móvil no puede poner y pasa. Le toca a usted.';siguienteTurno('y');return}
  var f=pos[0],l=ladosPosibles(f);DM.m.splice(DM.m.indexOf(f),1);
  /* Si cabe por los dos lados, lo pone donde deja peor al jugador (al azar, para no complicar) */
  poner(f,l[Math.floor(Math.random()*l.length)]);DM.pasa=0;
  DM.msg=antes+'El móvil pone '+nombreFicha(f)+'. Le toca a usted.';
  siguienteTurno('y');
};
P.domino=function(){
  if(!DM||DM.terminada){DM=nuevoDomino();if(DM.turno==='m'){DM.bloq=true;luegoD(juegaMovilD,1400)}}
  var e=extremos(),miTurno=DM.turno==='y'&&!DM.bloq,puede=DM.y.some(cabe);
  var mano=DM.y.slice().sort(function(a,b){return (a[0]+a[1])-(b[0]+b[1])});
  var dorsos='';for(var i=0;i<DM.m.length;i++)dorsos+='<span class="dorso-d"></span>';
  return {volver:'#jugar',html:
    '<div class="domino">'+
    '<div class="d-rival"><span class="sr">El móvil tiene '+DM.m.length+' fichas.</span><span class="d-dorsos">'+dorsos+'</span><small>Móvil: '+DM.m.length+' fichas · Pozo: '+DM.pozo.length+'</small></div>'+
    '<div class="d-mesa" aria-label="La mesa">'+DM.mesa.map(function(f,i){return ficha(f,true,i===0||i===DM.mesa.length-1?' punta':'')}).join('')+'</div>'+
    '<p class="d-puntas">Puede poner un <b>'+e[0]+'</b>'+(e[1]!==e[0]?' o un <b>'+e[1]+'</b>':'')+'</p>'+
    '<p class="b-msg" aria-live="polite">'+esc(DM.msg)+'</p>'+
    (DM.elige?'<div class="dos d-lados"><button type="button" class="btn" data-lado="i">A la izquierda<br>(con el '+e[0]+')</button><button type="button" class="btn" data-lado="d">A la derecha<br>(con el '+e[1]+')</button></div>':'')+
    (miTurno&&!puede?'<div class="pila"><button type="button" class="pri ancho grande-btn" id="robar">'+(DM.pozo.length?'No puedo poner: robar una ficha':'No puedo poner: pasar')+'</button></div>':'')+
    '<div class="d-mano" id="dmano">'+mano.map(function(f){var k=DM.y.indexOf(f),ok=miTurno&&cabe(f);
      return '<button type="button" class="d-boton'+(ok?' vale':'')+(DM.elige===f?' elegida':'')+'" data-k="'+k+'" aria-label="'+esc(nombreFicha(f))+(ok?', se puede poner':'')+'"'+(ok?'':' disabled')+'>'+ficha(f,false)+'</button>'}).join('')+'</div>'+
    '</div>'+
    '<details class="porque"><summary>¿Cómo se juega?</summary><p>Ponga una ficha que tenga el mismo número que una de las puntas de la mesa. Si no puede, robe del pozo; si el pozo está vacío, pase.</p><p>Gana quien se quede antes sin fichas. Si nadie puede poner, gana quien sume menos puntos.</p></details>',
    luego:function(){
      $('dmano').onclick=function(ev){
        var bt=ev.target.closest('[data-k]');if(!bt||bt.disabled||DM.bloq||DM.turno!=='y')return;
        var f=DM.y[+bt.dataset.k],l=ladosPosibles(f);
        if(l.length===2&&extremos()[0]!==extremos()[1]){DM.elige=f;DM.msg='Esta ficha cabe por los dos lados. ¿Dónde la pone?';pintaDomino();return}
        ponerYo(f,l[0]);
      };
      document.querySelectorAll('[data-lado]').forEach(function(b){b.onclick=function(){var f=DM.elige;DM.elige=null;ponerYo(f,b.dataset.lado)}});
      if($('robar'))$('robar').onclick=function(){
        if(DM.pozo.length){var f=DM.pozo.shift();DM.y.push(f);DM.msg='Ha robado '+nombreFicha(f)+'.'+(cabe(f)?' ¡Esa sí cabe!':'');pintaDomino()}
        else{DM.pasa++;DM.msg='Usted pasa.';siguienteTurno('m')}
      };
    }};
};
var ponerYo=function(f,lado){DM.y.splice(DM.y.indexOf(f),1);poner(f,lado);DM.pasa=0;DM.msg='Ha puesto '+nombreFicha(f)+'.';siguienteTurno('m')};
window.addEventListener('hashchange',function(){if(DM&&location.hash!=='#domino')DM.terminada=true});

/* ---------- Parejas ---------- */
var DIBUJOS=['🍎','🌻','🐱','⚽','🎸','🚗','🏠','☕','🐟','🍇','🌙','🎂'];
P.parejas=function(){
  var v=veces('parejas'),pares=v<2?3:v<5?4:6;
  var cartas=barajar(barajar(DIBUJOS).slice(0,pares).reduce(function(a,d){return a.concat([d,d])},[]));
  var vueltas=[],hechas=0,intentos=0,espera=false;
  return {volver:'#jugar',html:
    '<h1>Parejas</h1><p>Toque dos cartas. Si son iguales, se quedan.</p>'+
    '<div class="parejas p'+cartas.length+'" id="tab">'+cartas.map(function(d,i){return '<button type="button" class="carta" data-i="'+i+'" aria-label="Carta '+(i+1)+'"><span class="dorso" aria-hidden="true">✿</span><span class="cara" aria-hidden="true">'+d+'</span></button>'}).join('')+'</div>'+
    '<p class="centro suave" id="cuenta">Parejas: 0 de '+pares+'</p>',
    luego:function(){
      $('tab').onclick=function(e){
        var b=e.target.closest('.carta');if(!b||espera||b.classList.contains('vista'))return;
        b.classList.add('vista');vueltas.push(b);
        if(vueltas.length<2)return;
        intentos++;
        var a=vueltas[0],c=vueltas[1];
        if(cartas[a.dataset.i]===cartas[c.dataset.i]){
          a.classList.add('hecha');c.classList.add('hecha');vueltas=[];hechas++;
          $('cuenta').textContent='Parejas: '+hechas+' de '+pares;
          if(hechas===pares)setTimeout(function(){terminar('parejas',intentos<=pares*2?1:0,1,'Lo ha conseguido en '+intentos+' intentos.')},700);
        }else{
          espera=true;
          setTimeout(function(){a.classList.remove('vista');c.classList.remove('vista');vueltas=[];espera=false},1100);
        }
      };
    }};
};

/* ---------- Sopa de letras ---------- */
var LETRAS='AAAAEEEEIIOOOUUBCDFGLMNPRRSSTTV';
var hacerSopa=function(tam,palabras){
  for(var intento=0;intento<60;intento++){
    var g=[],ok=true,pos={};
    for(var y=0;y<tam;y++){g.push([]);for(var x=0;x<tam;x++)g[y].push('')}
    for(var k=0;k<palabras.length&&ok;k++){
      var w=palabras[k],puesto=false;
      for(var t=0;t<120&&!puesto;t++){
        var hor=Math.random()<.5;
        var x0=Math.floor(Math.random()*(tam-(hor?w.length:1)+1)),y0=Math.floor(Math.random()*(tam-(hor?1:w.length)+1));
        var cabe=true;
        for(var i=0;i<w.length;i++){var c=g[hor?y0:y0+i][hor?x0+i:x0];if(c&&c!==w[i]){cabe=false;break}}
        if(!cabe)continue;
        for(i=0;i<w.length;i++)g[hor?y0:y0+i][hor?x0+i:x0]=w[i];
        pos[w]={x:x0,y:y0,h:hor};puesto=true;
      }
      if(!puesto)ok=false;
    }
    if(!ok)continue;
    for(y=0;y<tam;y++)for(x=0;x<tam;x++)if(!g[y][x])g[y][x]=LETRAS[Math.floor(Math.random()*LETRAS.length)];
    return {g:g,pos:pos};
  }
  return null;
};
P.sopa=function(){
  if(estrellas()<10){location.replace('#jugar');return null}
  var v=veces('sopa'),tam=v<3?7:8,cuantas=v<3?4:5;
  var temas=D.sopa||[],tema=temas[(diaDelAno()+v)%temas.length];
  var palabras=barajar(tema.p.filter(function(w){return w.length<=tam})).slice(0,cuantas);
  var s=hacerSopa(tam,palabras);
  if(!s){palabras=palabras.slice(0,3);s=hacerSopa(tam,palabras)}
  var hallada={},inicio=null,pistas=0;
  var celda=function(x,y){return $('sopa').querySelector('[data-x="'+x+'"][data-y="'+y+'"]')};
  return {volver:'#jugar',html:
    '<h1><span aria-hidden="true">'+tema.ico+'</span> '+esc(tema.t)+'</h1>'+
    '<p>Toque la <b>primera letra</b> de una palabra y luego la <b>última</b>.</p>'+
    '<ul class="palabras" id="pal">'+palabras.map(function(w){return '<li data-w="'+w+'">'+w+'</li>'}).join('')+'</ul>'+
    '<div class="sopa t'+tam+'" id="sopa">'+s.g.map(function(f,y){return f.map(function(c,x){return '<button type="button" data-x="'+x+'" data-y="'+y+'">'+c+'</button>'}).join('')}).join('')+'</div>'+
    '<div id="msg" aria-live="polite"></div>'+
    '<div class="pila"><button type="button" class="btn ancho" id="pista">💡 Una pista</button></div>',
    luego:function(){
      $('sopa').onclick=function(e){
        var b=e.target.closest('button');if(!b)return;
        var x=+b.dataset.x,y=+b.dataset.y;
        if(!inicio){inicio={x:x,y:y};b.classList.add('marca');$('msg').innerHTML='<p class="bien">Ahora toque la última letra.</p>';return}
        var a=inicio;inicio=null;
        $('sopa').querySelectorAll('.marca').forEach(function(c){c.classList.remove('marca')});
        var hallado=null;
        palabras.forEach(function(w){if(hallada[w])return;var p=s.pos[w],fx=p.h?p.x+w.length-1:p.x,fy=p.h?p.y:p.y+w.length-1;
          if((a.x===p.x&&a.y===p.y&&x===fx&&y===fy)||(x===p.x&&y===p.y&&a.x===fx&&a.y===fy))hallado=w});
        if(hallado){
          hallada[hallado]=true;var p=s.pos[hallado];
          for(var i=0;i<hallado.length;i++)celda(p.h?p.x+i:p.x,p.h?p.y:p.y+i).classList.add('hallada');
          $('pal').querySelector('[data-w="'+hallado+'"]').classList.add('hecha');
          $('msg').innerHTML='<p class="bien">✅ ¡'+hallado+'!</p>';
          if(Object.keys(hallada).length===palabras.length)setTimeout(function(){terminar('sopa',pistas?0:1,1,'Ha encontrado todas las palabras.')},700);
        }else if(a.x===x&&a.y===y){$('msg').innerHTML=''}
        else $('msg').innerHTML='<p class="aviso">No es esa. Toque la primera letra y luego la última.</p>';
      };
      $('pista').onclick=function(){
        var w=palabras.filter(function(w){return !hallada[w]})[0];if(!w)return;pistas++;
        var p=s.pos[w],c=celda(p.x,p.y);c.classList.add('pista');setTimeout(function(){c.classList.remove('pista')},2500);
        $('msg').innerHTML='<p class="bien">La palabra '+w+' empieza en la letra que brilla.</p>';
      };
    }};
};

/* ---------- La planta ---------- */
P.planta=function(){
  var n=estrellas(),p=planta(n),sig=siguientePlanta(n);
  var texto='Mi planta de El Rincón ya es '+p.t.toLowerCase()+' '+p.e+' y tengo '+n+' estrellas. ¡Entra tú también! '+R.WEB;
  return {volver:'#inicio',html:
    '<div class="fiesta"><div class="planta-grande" aria-hidden="true">'+p.e+'</div>'+
    '<h1>Su planta: '+esc(p.t.toLowerCase())+'</h1>'+
    '<p>Tiene <b>'+n+' ⭐</b>. '+(sig?'Con '+sig.min+' ⭐ será '+sig.t.toLowerCase()+' '+sig.e+'.':'¡Ha llegado a lo más alto!')+'</p>'+
    (sig?'<div class="barra-progreso"><span style="width:'+Math.round((n-p.min)/(sig.min-p.min)*100)+'%"></span></div>':'')+
    '<p>📅 '+(R.racha()>1?R.racha()+' días seguidos. ¡Qué constancia!':'Vuelva mañana y empezará su racha.')+'</p></div>'+
    '<h2>Cómo ganar estrellas</h2><ul class="lista-grande"><li>🎲 Cada partida: 2 ⭐ (3 si es perfecta)</li><li>📱 Cada lección nueva: 3 ⭐</li><li>🕵️ La pregunta del engaño: 1 ⭐</li></ul>'+
    '<h2>Lo que se abre con estrellas</h2><ul class="lista-grande">'+JUEGOS.filter(function(j){return j.abre}).map(function(j){return '<li>'+(n>=j.abre?'✅':'🔒')+' '+esc(j.t)+' — '+j.abre+' ⭐</li>'}).join('')+
      PLANTA.slice(1).map(function(x){return '<li>'+(n>=x.min?'✅':'🔒')+' '+x.e+' '+esc(x.t)+' — '+x.min+' ⭐</li>'}).join('')+'</ul>'+
    '<div class="pila"><a class="btn pri ancho" href="#jugar">🎲 Jugar</a><a class="btn ancho" href="#aprender">📱 Aprender</a>'+
    '<a class="btn ancho" target="_blank" rel="noopener" href="'+esc(R.whatsapp(texto))+'">📲 Enseñar mi planta a la familia</a></div>'};
};
})();
