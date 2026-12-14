/* El Rincón — «Practique aquí»: un móvil de juguete dentro de la app.
   Una mano 👆 señala dónde tocar y la propia app comprueba que lo hace bien.
   Cada práctica es una función S[id](c) que va pintando pantallas y esperando toques.
   c.pinta(html)            pinta la pantalla del móvil de juguete
   c.di(texto, selector)    pone la instrucción arriba y la mano encima de lo que hay que tocar
   c.espera(selector, fn)   cuando toque eso, sigue; si toca otra cosa, le avisa con cariño
   c.alEscribir / c.alCambiar / c.mantener   para escribir, mover una barra o mantener el dedo
   c.bien(texto)            ¡conseguido! */
(function(){
'use strict';
var R=window.R,P=R.P,esc=R.esc,$=R.$;
var S={};R.SIMS=S;

/* ---------- Sonidos y vibración ---------- */
var ac=null;
var tono=function(f,d,v,cuando){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();var t=ac.currentTime+(cuando||0),o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(v==null?.15:v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d+.05)}catch(e){}};
var melodiaBien=function(){tono(523,.18,.15);tono(659,.18,.15,.16);tono(784,.35,.15,.32)};
var vibrar=function(p){try{if(navigator.vibrate)navigator.vibrate(p)}catch(e){}};
R.tono=tono;R.melodiaBien=melodiaBien;

/* ---------- Piezas del móvil de juguete ---------- */
var hora=function(){var d=new Date();return d.getHours()+':'+('0'+d.getMinutes()).slice(-2)};
var barra=function(b,carga){return '<div class="s-barra"><span>'+hora()+'</span><span class="s-iconos">📶 <span class="s-bat'+(b<25?' baja':'')+'" id="s-bat"><i style="width:'+(b||70)+'%"></i></span>'+(carga?'⚡':'')+'</span></div>'};
var APPS=[['telefono','📞','Teléfono','#2e9d57'],['whatsapp','💬','WhatsApp','#25d366'],['camara','📷','Cámara','#475569'],['fotos','🖼️','Fotos','#f59e0b'],
          ['ajustes','⚙️','Ajustes','#64748b'],['reloj','⏰','Reloj','#1e293b'],['tiempo','⛅','El tiempo','#0ea5e9'],['mensajes','✉️','Mensajes','#2563eb']];
var escritorio=function(b){return barra(b)+'<div class="s-escritorio">'+APPS.map(function(a){return '<button type="button" class="s-app" data-app="'+a[0]+'"><span style="background:'+a[3]+'">'+a[1]+'</span>'+a[2]+'</button>'}).join('')+'</div>'};
var cabecera=function(titulo,derecha,claseTitulo){return '<div class="s-cab"><span class="s-atras" role="button">←</span><span class="'+(claseTitulo||'s-titulo')+'">'+titulo+'</span><span class="s-der">'+(derecha||'')+'</span></div>'};
var avatar=function(n,col){return '<span class="s-av" style="background:'+(col||'#7c9cc9')+'">'+esc(n.charAt(0).toUpperCase())+'</span>'};
var nombre=function(){var c=R.cfg(),n=c&&c.personas&&c.personas[0]&&c.personas[0].n;return n||'Lucía'};

/* WhatsApp */
var waLista=function(c){
  var chats=[['yo',c.nombre,'¿Qué tal estás? 😊','#e4572e'],['familia','Familia 👪','Javi: ¡El domingo paella!','#2e9d57'],['pepe','Pepe del bar','¿Echamos la partida?','#6b4fb3'],['farmacia','Farmacia Plaza','Su pedido está listo','#0e7490']];
  return barra()+'<div class="s-wa-cab">WhatsApp</div><div class="s-lista">'+chats.map(function(x){return '<button type="button" class="s-fila" data-chat="'+x[0]+'">'+avatar(x[1],x[3])+'<span><b>'+esc(x[1])+'</b><small>'+esc(x[2])+'</small></span></button>'}).join('')+'</div>';
};
var waChat=function(c,titulo,msgs){
  return barra()+'<div class="s-cab s-wa">'+'<span class="s-atras" role="button">←</span>'+avatar(titulo,'#e4572e')+'<span class="s-titulo">'+esc(titulo)+'</span><span class="s-der"><span class="s-video" role="button" aria-label="Videollamada">📹</span><span role="button">📞</span></span></div>'+
    '<div class="s-msgs">'+msgs.map(burbuja).join('')+'</div>'+
    '<div class="s-abajo">'+(c.ios?'<span class="s-mas" role="button" aria-label="Más">＋</span>':'')+'<input class="s-caja" placeholder="Mensaje" autocomplete="off" autocapitalize="sentences" aria-label="Escribir mensaje">'+(c.ios?'':'<span class="s-clip" role="button" aria-label="Adjuntar">📎</span>')+'<span class="s-cam" role="button">📷</span><span class="s-enviar" role="button" aria-label="Enviar">🎤</span></div>';
};
var burbuja=function(m){return '<div class="s-msg'+(m.yo?' yo':'')+'">'+(m.de?'<b style="color:'+(m.col||'#c2410c')+'">'+esc(m.de)+'</b>':'')+(m.html||esc(m.t))+'<small>'+hora()+(m.yo?' ✓✓':'')+'</small></div>'};
var anadir=function(c,m){var l=c.q('.s-msgs');l.insertAdjacentHTML('beforeend',burbuja(m));l.scrollTop=l.scrollHeight};
var abrirWhatsApp=function(c,chat,sigue){
  c.pinta(escritorio());
  c.di('Toque WhatsApp: el globo verde','[data-app=whatsapp]');
  c.espera('[data-app=whatsapp]',function(){
    c.pinta(waLista(c));
    var n=chat==='familia'?'el grupo «Familia»':c.nombre;
    c.di('Toque '+(chat==='familia'?n:'el nombre de '+n)+' para abrir la conversación','[data-chat='+chat+']');
    c.espera('[data-chat='+chat+']',sigue);
  });
};
var MSG_FAMILIA=[{de:'María',t:'¿Quién viene el domingo?',col:'#2e9d57'},{de:'Lucía',t:'¡Yo voy! Llevo el postre 🍰',col:'#c2410c'},{de:'Javi',t:'¡El domingo paella para todos! 🥘',col:'#6b4fb3'}];

/* ---------- El motor ---------- */
var parar=null;
var correr=function(id,caja,alAcabar){
  var pant=caja.querySelector('.s-pantalla'),mano=caja.querySelector('.s-mano'),texto=$('s-texto'),aviso=$('s-aviso');
  var objetivo=null,accion=null,libre=false,timers=[],marcaSel=null,vivo=true;
  var quitarMano=function(){mano.hidden=true;caja.querySelectorAll('.s-obj').forEach(function(e){e.classList.remove('s-obj')})};
  var ponerMano=function(sel){
    quitarMano();marcaSel=sel;if(!sel)return;
    var el=caja.querySelector(sel);if(!el)return;
    el.classList.add('s-obj');
    if(el.scrollIntoView&&pant.contains(el)){var lp=el.closest('.s-lista,.s-msgs,.s-scroll');if(lp)el.scrollIntoView({block:'nearest'})}
    var vr=el.getBoundingClientRect(),alto=window.innerHeight||600;
    if(vr.bottom>alto-8||vr.top<70)window.scrollBy(0,vr.bottom>alto-8?vr.bottom-alto+70:vr.top-90);
    var r=el.getBoundingClientRect(),cr=caja.getBoundingClientRect();
    var izq=r.left-cr.left+r.width/2-mano.offsetWidth/2,arr=r.top-cr.top+r.height*.6;
    if(el.classList.contains('s-lado')){izq=r.left-cr.left-mano.offsetWidth-2;arr=r.top-cr.top-6;mano.classList.add('lado')}else mano.classList.remove('lado');
    mano.style.left=Math.max(0,izq)+'px';mano.style.top=Math.min(arr,cr.height-40)+'px';mano.hidden=false;
  };
  var recolocar=function(){if(vivo&&marcaSel)ponerMano(marcaSel)};
  window.addEventListener('resize',recolocar);
  var c={
    ios:R.progreso().movil==='iphone',nombre:nombre(),
    q:function(sel){return caja.querySelector(sel)},
    pinta:function(h){pant.innerHTML=h;quitarMano()},
    di:function(t,sel){texto.textContent=t;aviso.innerHTML='';if(R.vozAuto&&R.vozAuto())R.decir(t);setTimeout(function(){if(vivo)ponerMano(sel)},30)},
    espera:function(sel,fn){objetivo=sel;accion=fn;libre=false},
    libre:function(){objetivo=null;accion=null;libre=true},
    luego:function(ms,fn){timers.push(setTimeout(function(){if(vivo)fn()},ms))},
    alEscribir:function(sel,vale,fn){var el=c.q(sel),hecho=false;el.addEventListener('input',function(){if(!hecho&&vale(el.value)){hecho=true;fn(el.value)}})},
    alCambiar:function(sel,vale,fn){var el=c.q(sel),hecho=false;el.addEventListener('input',function(){if(!hecho&&vale(+el.value)){hecho=true;fn(+el.value)}})},
    mantener:function(sel,ms,alEmpezar,ok,corto){
      var el=c.q(sel),t0=0,tic=null,hecho=false;libre=true;objetivo=null;
      var empieza=function(e){if(hecho)return;e.preventDefault();t0=Date.now();alEmpezar(true);tic=setInterval(function(){alEmpezar(Date.now()-t0)},250)};
      var acaba=function(){if(!t0)return;clearInterval(tic);var d=Date.now()-t0;t0=0;if(d>=ms){hecho=true;ok()}else corto()};
      el.addEventListener('pointerdown',empieza);el.addEventListener('pointerup',acaba);el.addEventListener('pointerleave',acaba);el.addEventListener('pointercancel',acaba);
      el.addEventListener('contextmenu',function(e){e.preventDefault()});
    },
    avisa:function(t){aviso.innerHTML='<p class="aviso">'+t+'</p>'},
    bien:function(t){objetivo=null;accion=null;libre=true;quitarMano();marcaSel=null;melodiaBien();vibrar(80);alAcabar(t)}
  };
  caja.onclick=function(e){
    if(!objetivo){return}
    var t=e.target.closest(objetivo);
    if(t&&caja.contains(t)){var f=accion;objetivo=null;accion=null;aviso.innerHTML='';tono(880,.06,.05);f(t,e);return}
    if(libre||e.target.closest('input,textarea,select'))return;
    c.avisa('Casi. Toque donde señala la mano 👆');
    mano.classList.remove('rebota');void mano.offsetWidth;mano.classList.add('rebota');
  };
  S[id](c);
  parar=function(){vivo=false;timers.forEach(clearTimeout);window.removeEventListener('resize',recolocar);R.callar()};
};
window.addEventListener('hashchange',function(){if(parar){parar();parar=null}});

/* ---------- Las prácticas ---------- */
S.volumen=function(c){
  var nivel=2;
  var pinta=function(){c.pinta(escritorio()+'<div class="s-vol"><span>🔊</span><div class="s-volbar"><i style="height:'+(nivel/6*100)+'%"></i></div></div>')};
  pinta();
  var otraVez=function(){
      nivel++;pinta();tono(660,.25,.03*nivel);
      if(nivel<6){c.di('¡Eso es! Siga tocando el botón de arriba hasta llenar la barra','.s-subir');c.espera('.s-subir',otraVez)}
      else{c.di('¡Ya está al máximo! Ahora toque el botón de abajo para bajarlo un poco','.s-bajar');
        c.espera('.s-bajar',function(){nivel--;pinta();tono(660,.25,.1);c.bien('¡Perfecto! Ya sabe subir y bajar el volumen.')})}
  };
  c.di('Toque el botón de arriba, en el lado del móvil, para subir el volumen','.s-subir');
  c.espera('.s-subir',otraVez);
};
S.contestar=function(c){
  var sonando=true;
  var sonar=function(){if(!sonando)return;tono(880,.3,.08);tono(660,.3,.08,.35);vibrar([300,200,300]);c.luego(2000,sonar)};
  c.pinta(barra()+'<div class="s-llamada">'+avatar(c.nombre,'#e4572e').replace('s-av','s-av s-av-g')+'<h3>'+esc(c.nombre)+'</h3><p>Llamada entrante…</p>'+
    (c.ios?'<div class="s-deslizar"><span class="s-coger s-bola" role="button" aria-label="Contestar">📞</span><span>deslizar para responder</span></div>'
          :'<div class="s-botones"><span class="s-colgar" role="button" aria-label="Rechazar">📞</span><span class="s-coger" role="button" aria-label="Contestar">📞</span></div>')+'</div>');
  sonar();
  c.di(c.ios?'Le está llamando '+c.nombre+'. Toque el botón verde (en su iPhone se arrastra a la derecha)':'Le está llamando '+c.nombre+'. Toque el botón verde para contestar','.s-coger');
  c.espera('.s-coger',function(){
    sonando=false;vibrar(0);var s=0;
    c.pinta(barra()+'<div class="s-llamada">'+avatar(c.nombre,'#e4572e').replace('s-av','s-av s-av-g')+'<h3>'+esc(c.nombre)+'</h3><p id="s-crono">00:00</p><div class="s-botones"><span class="s-gris" role="button">🔈</span><span class="s-colgar" role="button" aria-label="Colgar">📞</span></div></div>');
    var cr=function(){s++;var e=c.q('#s-crono');if(e){e.textContent='00:'+('0'+s).slice(-2);c.luego(1000,cr)}};c.luego(1000,cr);
    R.decir('¡Hola! ¡Qué bien que me contesta!');
    c.libre();
    c.luego(2600,function(){
      c.di('¡Ya está hablando! Para colgar, toque el botón rojo','.s-colgar');
      c.espera('.s-colgar',function(){R.callar();c.pinta(barra()+'<div class="s-llamada"><h3>Llamada terminada</h3></div>');c.bien('¡Muy bien! Ya sabe contestar y colgar.')});
    });
  });
};
var appTelefono=function(c,pestana){
  var contactos=['Ana','Carmen',c.nombre,'Médico','Pepe','Taxi'].sort(function(a,b){return a.localeCompare(b)});
  var tabs='<div class="s-tabs">'+[['favoritos','⭐','Favoritos'],['recientes','🕒','Recientes'],['contactos','👤','Contactos'],['teclado','⌨️','Teclado']].map(function(t){return '<span role="button" data-tab="'+t[0]+'"'+(pestana===t[0]?' class="on"':'')+'>'+t[1]+'<small>'+t[2]+'</small></span>'}).join('')+'</div>';
  var cuerpo='';
  if(pestana==='contactos')cuerpo='<div class="s-cab"><span></span><span class="s-titulo">Contactos</span><span class="s-der"><span class="s-nuevo" role="button" aria-label="Nuevo contacto">＋</span></span></div><div class="s-lista">'+contactos.map(function(n){return '<button type="button" class="s-fila" data-c="'+(n===c.nombre?'yo':esc(n))+'">'+avatar(n)+'<span><b>'+esc(n)+'</b></span></button>'}).join('')+'</div>';
  else if(pestana==='recientes')cuerpo='<div class="s-cab"><span></span><span class="s-titulo">Recientes</span><span></span></div><div class="s-lista">'+
    '<button type="button" class="s-fila" data-r="raro"><span class="s-av" style="background:#c8102e">?</span><span><b style="color:#c8102e">+34 912 000 777 (3)</b><small>Llamadas perdidas · hoy</small></span></button>'+
    ['Carmen',c.nombre,'Médico'].map(function(n){return '<button type="button" class="s-fila">'+avatar(n)+'<span><b>'+esc(n)+'</b><small>Ayer</small></span></button>'}).join('')+'</div>';
  else cuerpo='<div class="s-cab"><span></span><span class="s-titulo">Teléfono</span><span></span></div><p class="s-centro">Toque abajo una opción</p>';
  return barra()+'<div class="s-app-cont">'+cuerpo+'</div>'+tabs;
};
S.llamar=function(c){
  c.pinta(escritorio());
  c.di('Toque «Teléfono»: el dibujo verde del teléfono','[data-app=telefono]');
  c.espera('[data-app=telefono]',function(){
    c.pinta(appTelefono(c,'favoritos'));
    c.di('Abajo, toque «Contactos»','[data-tab=contactos]');
    c.espera('[data-tab=contactos]',function(){
      c.pinta(appTelefono(c,'contactos'));
      c.di('Busque a '+c.nombre+' y toque su nombre','[data-c=yo]');
      c.espera('[data-c=yo]',function(){
        c.pinta(barra()+cabecera('')+'<div class="s-ficha">'+avatar(c.nombre,'#e4572e').replace('s-av','s-av s-av-g')+'<h3>'+esc(c.nombre)+'</h3><p>600 123 456</p><div class="s-acciones"><span class="s-llamar" role="button">📞<small>Llamar</small></span><span role="button">💬<small>Mensaje</small></span><span role="button">📹<small>Vídeo</small></span></div></div>');
        c.di('Toque «Llamar»','.s-llamar');
        c.espera('.s-llamar',function(){
          c.pinta(barra()+'<div class="s-llamada">'+avatar(c.nombre,'#e4572e').replace('s-av','s-av s-av-g')+'<h3>'+esc(c.nombre)+'</h3><p>Llamando…</p><div class="s-botones"><span class="s-colgar" role="button">📞</span></div></div>');
          tono(440,.6,.06);c.luego(1500,function(){c.bien('¡Muy bien! Así se llama a alguien de la agenda.')});
        });
      });
    });
  });
};
S.guardar=function(c){
  c.pinta(escritorio());
  c.di('Toque «Teléfono»','[data-app=telefono]');
  c.espera('[data-app=telefono]',function(){
    c.pinta(appTelefono(c,'favoritos'));
    c.di('Abajo, toque «Contactos»','[data-tab=contactos]');
    c.espera('[data-tab=contactos]',function(){
      c.pinta(appTelefono(c,'contactos'));
      c.di('Arriba a la derecha, toque el «＋» para crear un contacto nuevo','.s-nuevo');
      c.espera('.s-nuevo',function(){
        c.pinta(barra()+cabecera('Contacto nuevo','<span class="s-guardar" role="button">'+(c.ios?'OK':'Guardar')+'</span>')+
          '<div class="s-form"><label>Nombre<input class="s-n" autocomplete="off" autocapitalize="words"></label><label>Teléfono<input class="s-t" inputmode="tel" type="tel" autocomplete="off"></label></div>');
        c.di('Toque donde pone «Nombre» y escriba: Farmacia','.s-n');
        c.alEscribir('.s-n',function(v){return v.trim().length>=3},function(){
          c.di('¡Bien! Ahora toque «Teléfono» y escriba un número de 9 cifras, por ejemplo 600 123 456','.s-t');
          c.alEscribir('.s-t',function(v){return v.replace(/\D/g,'').length>=9},function(){
            c.q('.s-t').blur();
            c.di('¡Muy bien! Arriba a la derecha, toque «'+(c.ios?'OK':'Guardar')+'»','.s-guardar');
            c.espera('.s-guardar',function(){
              var n=c.q('.s-n').value.trim();
              c.pinta(barra()+cabecera('')+'<div class="s-ficha">'+avatar(n,'#2e9d57').replace('s-av','s-av s-av-g')+'<h3>'+esc(n)+'</h3><p>Guardado ✓</p></div>');
              c.bien('¡Perfecto! Ya sabe guardar un número.');
            });
          });
        });
      });
    });
  });
};
S.letra=function(c){
  c.pinta(escritorio());
  c.di('Toque «Ajustes»: la rueda gris','[data-app=ajustes]');
  c.espera('[data-app=ajustes]',function(){
    var items=[['wifi','📶','Wi-Fi'],['sonido','🔔','Sonido'],['pantalla','☀️',c.ios?'Pantalla y brillo':'Pantalla'],['bateria','🔋','Batería'],['seguridad','🔒','Seguridad']];
    c.pinta(barra()+cabecera('Ajustes')+'<div class="s-lista">'+items.map(function(i){return '<button type="button" class="s-fila" data-aj="'+i[0]+'"><span class="s-ic">'+i[1]+'</span><span><b>'+i[2]+'</b></span></button>'}).join('')+'</div>');
    c.di('Toque «'+(c.ios?'Pantalla y brillo':'Pantalla')+'»','[data-aj=pantalla]');
    c.espera('[data-aj=pantalla]',function(){
      c.pinta(barra()+cabecera(c.ios?'Pantalla y brillo':'Pantalla')+'<div class="s-lista"><button type="button" class="s-fila"><span class="s-ic">🔆</span><span><b>Brillo</b></span></button><button type="button" class="s-fila" data-aj="letra"><span class="s-ic">🔠</span><span><b>'+(c.ios?'Tamaño del texto':'Tamaño de fuente')+'</b></span></button><button type="button" class="s-fila"><span class="s-ic">🌙</span><span><b>Modo oscuro</b></span></button></div>');
      c.di('Toque «'+(c.ios?'Tamaño del texto':'Tamaño de fuente')+'»','[data-aj=letra]');
      c.espera('[data-aj=letra]',function(){
        c.pinta(barra()+cabecera(c.ios?'Tamaño del texto':'Tamaño de fuente')+'<div class="s-form"><p class="s-muestra" id="s-muestra">Así se verá la letra</p><div class="s-rango-cont"><span>A</span><input type="range" class="s-rango" min="1" max="5" value="2" aria-label="Tamaño de letra"><span style="font-size:1.6em">A</span></div></div>');
        var r=c.q('.s-rango');r.addEventListener('input',function(){c.q('#s-muestra').style.fontSize=(0.8+r.value*0.25)+'em'});
        c.di('Mueva el circulito de la barra hacia la derecha, hasta que lea bien','.s-rango');c.libre();
        c.alCambiar('.s-rango',function(v){return v>=4},function(){c.bien('¡Muy bien! Así se pone la letra más grande.')});
      });
    });
  });
};
S.bateria=function(c){
  c.pinta(escritorio(18)+'<span class="s-cargador" role="button">🔌 Enchufar el cargador</span>');
  c.di('Mire arriba a la derecha: el dibujo de la pila es la batería. Tóquelo','#s-bat');
  c.espera('#s-bat',function(){
    c.q('.s-escritorio').insertAdjacentHTML('beforebegin','<div class="s-nota">🔋 Le queda un 18 %. ¡Hay que cargarlo!</div>');
    c.di('Queda poca batería: la pila está casi vacía. Toque «Enchufar el cargador»','.s-cargador');
    c.espera('.s-cargador',function(){
      c.pinta(escritorio(40).replace('</span></span></div>','</span>⚡</span></div>')+'<div class="s-nota">⚡ Cargando… Puede seguir usando el móvil.</div>');
      c.bien('¡Muy bien! El rayo ⚡ quiere decir que se está cargando.');
    });
  });
};
S['wa-escribir']=function(c){
  abrirWhatsApp(c,'yo',function(){
    c.pinta(waChat(c,c.nombre,[{t:'¿Qué tal estás? 😊'}]));
    c.di('Toque abajo, donde pone «Mensaje»','.s-caja');
    c.espera('.s-caja',function(){
      var caja=c.q('.s-caja');caja.focus();
      caja.addEventListener('input',function(){c.q('.s-enviar').textContent=caja.value.trim()?'➤':'🎤'});
      c.di('Escriba «Hola» con el teclado','.s-caja');c.libre();
      c.alEscribir('.s-caja',function(v){return v.trim().length>=2},function(){
        c.di('¡Muy bien! Ahora toque la flecha verde ➤ para enviarlo','.s-enviar');
        c.espera('.s-enviar',function(){
          var t=caja.value.trim();caja.value='';caja.blur();c.q('.s-enviar').textContent='🎤';
          anadir(c,{yo:true,t:t});
          c.luego(1300,function(){anadir(c,{t:'¡Hola! ¡Qué ilusión que me escribas! 😘'});c.bien('¡Mensaje enviado! Y le han contestado.')});
          c.libre();
        });
      });
    });
  });
};
S['wa-audio']=function(c){
  abrirWhatsApp(c,'yo',function(){
    c.pinta(waChat(c,c.nombre,[{t:'¿Me mandas un audio? 😊'}]));
    var intentar=function(){
      c.di('Mantenga el dedo apretado en el micrófono 🎤 y diga «Hola». Suelte al terminar','.s-enviar');
      c.mantener('.s-enviar',1500,function(ms){
        var caja=c.q('.s-caja');caja.value='🔴 Grabando… 0:0'+Math.floor((ms===true?0:ms)/1000);c.q('.s-enviar').classList.add('grabando');
      },function(){
        c.q('.s-caja').value='';c.q('.s-enviar').classList.remove('grabando');
        anadir(c,{yo:true,html:'<span class="s-audio">▶ ━━━━━━ 0:0'+(2+Math.floor(Math.random()*3))+'</span>'});
        c.bien('¡Audio enviado! Así de fácil.');
      },function(){
        c.q('.s-caja').value='';c.q('.s-enviar').classList.remove('grabando');
        c.avisa('Hay que mantener el dedo apretado mientras habla, sin soltarlo. Pruebe otra vez.');
      });
    };
    intentar();
  });
};
S['wa-foto']=function(c){
  abrirWhatsApp(c,'yo',function(){
    c.pinta(waChat(c,c.nombre,[{t:'¡Mándame una foto! 📷'}]));
    var sel=c.ios?'.s-mas':'.s-clip';
    c.di(c.ios?'Toque el «＋» de abajo a la izquierda':'Toque el clip 📎 de abajo',sel);
    c.espera(sel,function(){
      c.q('.s-abajo').insertAdjacentHTML('beforebegin','<div class="s-hoja">'+[['galeria','🖼️',c.ios?'Fotos':'Galería'],['camara','📷','Cámara'],['doc','📄','Documento'],['ubi','📍','Ubicación']].map(function(x){return '<span role="button" data-m="'+x[0]+'"><i>'+x[1]+'</i>'+x[2]+'</span>'}).join('')+'</div>');
      c.di('Toque «'+(c.ios?'Fotos':'Galería')+'»','[data-m=galeria]');
      c.espera('[data-m=galeria]',function(){
        var fotos=['🌅','🐶','🎂','👶','🌳','⛪'];
        c.pinta(barra()+cabecera(c.ios?'Fotos':'Galería')+'<div class="s-fotos">'+fotos.map(function(f){return '<span class="s-foto" role="button">'+f+'</span>'}).join('')+'</div>');
        c.di('Toque la foto que quiera mandar','.s-foto');
        c.espera('.s-foto',function(el){
          var f=el.textContent;
          c.pinta(barra()+cabecera('')+'<div class="s-vista">'+f+'</div><div class="s-abajo"><input class="s-caja" placeholder="Añadir un comentario…" aria-label="Comentario"><span class="s-enviar s-enviar2" role="button" aria-label="Enviar">➤</span></div>');
          c.di('Toque la flecha verde ➤ para enviarla','.s-enviar2');
          c.espera('.s-enviar2',function(){
            c.pinta(waChat(c,c.nombre,[{t:'¡Mándame una foto! 📷'},{yo:true,html:'<span class="s-foto-env">'+f+'</span>'}]));
            c.libre();c.luego(1200,function(){anadir(c,{t:'¡Qué bonita! ❤️'});c.bien('¡Foto enviada!')});
          });
        });
      });
    });
  });
};
S['wa-video']=function(c){
  abrirWhatsApp(c,'yo',function(){
    c.pinta(waChat(c,c.nombre,[{t:'¿Hacemos una videollamada? 📹'}]));
    c.di('Arriba a la derecha, toque la cámara de vídeo 📹','.s-video');
    c.espera('.s-video',function(){
      c.pinta('<div class="s-videollamada"><div class="s-cara">👩</div><p id="s-est">Llamando…</p><div class="s-yo">🧓</div><div class="s-botones"><span class="s-gris" role="button">🎤</span><span class="s-colgar" role="button" aria-label="Colgar">📞</span></div></div>');
      tono(440,.5,.05);c.libre();
      c.luego(1800,function(){c.q('#s-est').textContent=c.nombre;R.decir('¡Hola! ¡Qué bien verte!');
        c.luego(1600,function(){c.di('¡Ya se ven! Para colgar, toque el botón rojo','.s-colgar');
          c.espera('.s-colgar',function(){R.callar();c.bien('¡Muy bien! Ya sabe hacer videollamadas.')})})});
    });
  });
};
S['wa-grupo']=function(c){
  abrirWhatsApp(c,'familia',function(){
    c.pinta(waChat(c,'Familia 👪',MSG_FAMILIA));
    c.di('Cada mensaje lleva arriba el nombre de quien lo escribe. Toque el último mensaje, el de más abajo','.s-msg:last-child');
    c.espera('.s-msg:last-child',function(){c.bien('¡Eso es! El último lo escribió Javi. Así se lee un grupo.')});
  });
};
S['wa-silenciar']=function(c){
  abrirWhatsApp(c,'familia',function(){
    c.pinta(waChat(c,'Familia 👪',MSG_FAMILIA));
    c.di('Toque arriba, en el nombre del grupo','.s-titulo');
    c.espera('.s-titulo',function(){
      c.pinta(barra()+cabecera('Info. del grupo')+'<div class="s-ficha"><span class="s-av s-av-g" style="background:#2e9d57">F</span><h3>Familia 👪</h3><p>Grupo · 6 personas</p></div><div class="s-lista"><button type="button" class="s-fila" data-i="silenciar"><span class="s-ic">🔕</span><span><b>'+(c.ios?'Silenciar':'Silenciar notificaciones')+'</b></span></button><button type="button" class="s-fila"><span class="s-ic">🖼️</span><span><b>Archivos y fotos</b></span></button></div>');
      c.di('Toque «'+(c.ios?'Silenciar':'Silenciar notificaciones')+'»','[data-i=silenciar]');
      c.espera('[data-i=silenciar]',function(){
        c.q('.s-pantalla').insertAdjacentHTML('beforeend','<div class="s-dialogo"><b>Silenciar durante…</b><span role="button">8 horas</span><span role="button">1 semana</span><span role="button" data-s="siempre">Siempre</span></div>');
        c.di('Toque «Siempre»','[data-s=siempre]');
        c.espera('[data-s=siempre]',function(){c.q('.s-dialogo').remove();c.q('[data-i=silenciar] b').textContent='🔕 Silenciado';c.bien('¡Listo! Ya no sonará, pero podrá leerlo cuando quiera.')});
      });
    });
  });
};
/* Fotos */
var GALERIA=['🌅','🐶','🎂','👶','🌳','⛪','🌫️','🌻','🏖️'];
var appFotos=function(c){return barra()+cabecera(c.ios?'Fotos':'Galería')+'<div class="s-fotos">'+GALERIA.map(function(f,i){return '<span class="s-foto" role="button" data-f="'+i+'">'+f+'</span>'}).join('')+'</div>'};
S['foto-hacer']=function(c){
  c.pinta(escritorio());
  c.di('Toque «Cámara»','[data-app=camara]');
  c.espera('[data-app=camara]',function(){
    c.pinta('<div class="s-camara"><div class="s-escena">🏞️</div><div class="s-cam-abajo"><span class="s-mini"></span><span class="s-disparar" role="button" aria-label="Hacer la foto"></span><span class="s-girar">🔄</span></div></div>');
    c.di('Apunte y toque el botón redondo grande de abajo para hacer la foto','.s-disparar');
    c.espera('.s-disparar',function(){
      c.q('.s-camara').classList.add('flash');tono(1200,.05,.1);tono(800,.08,.1,.06);
      c.q('.s-mini').textContent='🏞️';
      c.luego(500,function(){c.bien('¡Foto hecha! Se guarda sola en sus fotos.')});
    });
  });
};
S['foto-ver']=function(c){
  c.pinta(escritorio());
  c.di('Toque «Fotos»','[data-app=fotos]');
  c.espera('[data-app=fotos]',function(){
    c.pinta(appFotos(c));
    c.di('Toque una foto para verla en grande','.s-foto');
    c.espera('.s-foto',function(el){
      var i=+el.dataset.f;
      var ver=function(){c.pinta(barra()+cabecera('')+'<div class="s-vista">'+GALERIA[i%GALERIA.length]+'</div><div class="s-flechas"><span role="button" class="s-ant">‹</span><span role="button" class="s-sig">›</span></div>')};
      ver();
      c.di('Para ver la siguiente, toque la flecha › (en su móvil también puede deslizar el dedo)','.s-sig');
      c.espera('.s-sig',function(){i++;ver();
        c.di('¡Muy bien! Para volver a todas las fotos, toque la flecha ← de arriba','.s-atras');
        c.espera('.s-atras',function(){c.pinta(appFotos(c));c.bien('¡Perfecto! Ya sabe ver sus fotos.')});
      });
    });
  });
};
S['foto-borrar']=function(c){
  c.pinta(appFotos(c));
  c.di('Esta foto salió movida 🌫️. Tóquela para abrirla','[data-f="6"]');
  c.espera('[data-f="6"]',function(){
    c.pinta(barra()+cabecera('')+'<div class="s-vista borrosa">🌫️</div><div class="s-tabs"><span role="button">↗️<small>Compartir</small></span><span role="button">✏️<small>Editar</small></span><span role="button">❤️<small>Favorita</small></span><span role="button" class="s-papelera">🗑️<small>Borrar</small></span></div>');
    c.di('Toque la papelera 🗑️ de abajo','.s-papelera');
    c.espera('.s-papelera',function(){
      c.q('.s-pantalla').insertAdjacentHTML('beforeend','<div class="s-dialogo"><b>¿Mover a la papelera?</b><span role="button" class="s-si">Mover a la papelera</span><span role="button">Cancelar</span></div>');
      c.di('Toque «Mover a la papelera»','.s-si');
      c.espera('.s-si',function(){GALERIA=GALERIA.filter(function(f){return f!=='🌫️'});c.pinta(appFotos(c));GALERIA.splice(6,0,'🌫️');c.bien('¡Borrada! Si se equivoca, se puede recuperar de la papelera durante 30 días.')});
    });
  });
};
/* Día a día */
S.linterna=function(c){
  c.pinta(escritorio());
  c.di('Toque la barrita de arriba del todo. En su móvil hay que deslizar el dedo desde arriba hacia abajo','.s-barra');
  c.espera('.s-barra',function(){
    var panel=function(on){return barra()+'<div class="s-rapidos">'+[['wifi','📶','Wi-Fi',1],['linterna','🔦','Linterna',on],['sonido','🔔','Sonido',1],['avion','✈️','Modo avión',0],['rotar','🔄','Girar',0],['bt','🔵','Bluetooth',0]].map(function(t){return '<span role="button" data-t="'+t[0]+'" class="'+(t[3]?'on':'')+'"><i>'+t[1]+'</i>'+t[2]+'</span>'}).join('')+'</div>'+(on?'<div class="s-luz">💡</div>':'')};
    c.pinta(panel(0));
    c.di('Toque «Linterna» 🔦','[data-t=linterna]');
    c.espera('[data-t=linterna]',function(){
      c.pinta(panel(1));c.di('¡Encendida! Para apagarla, tóquela otra vez','[data-t=linterna]');
      c.espera('[data-t=linterna]',function(){c.pinta(panel(0));c.bien('¡Muy bien! Ya sabe encender y apagar la linterna.')});
    });
  });
};
S.alarma=function(c){
  c.pinta(escritorio());
  c.di('Toque «Reloj»','[data-app=reloj]');
  c.espera('[data-app=reloj]',function(){
    c.pinta(barra()+'<div class="s-cab"><span></span><span class="s-titulo">Alarmas</span><span class="s-der"><span class="s-nuevo" role="button" aria-label="Nueva alarma">＋</span></span></div><div class="s-lista"><div class="s-fila"><span><b class="s-hora-l">7:00</b><small>Desactivada</small></span></div></div>');
    c.di('Toque el «＋» para poner una alarma nueva','.s-nuevo');
    c.espera('.s-nuevo',function(){
      var h=7,m=0;
      var pinta=function(){c.pinta(barra()+cabecera('Nueva alarma','<span class="s-guardar" role="button">Guardar</span>')+'<div class="s-reloj"><div class="s-rueda"><span role="button" class="s-hmas">▲</span><b>'+h+'</b><span role="button" class="s-hmenos">▼</span></div><b class="s-dos">:</b><div class="s-rueda"><span role="button" class="s-mmas">▲</span><b>'+('0'+m).slice(-2)+'</b><span role="button" class="s-mmenos">▼</span></div></div>')};
      pinta();
      c.di('Ponga las 8:30. Toque ▲ en las horas hasta el 8, y ▲ en los minutos hasta el 30','.s-hmas');
      var paso=function(el){
        if(el.classList.contains('s-hmas'))h=(h+1)%24;else if(el.classList.contains('s-hmenos'))h=(h+23)%24;
        else if(el.classList.contains('s-mmas'))m=(m+5)%60;else if(el.classList.contains('s-mmenos'))m=(m+55)%60;
        pinta();
        if(h===8&&m===30){c.di('¡Las 8:30! Ahora toque «Guardar»','.s-guardar');c.espera('.s-guardar',function(){
          c.pinta(barra()+'<div class="s-cab"><span></span><span class="s-titulo">Alarmas</span><span></span></div><div class="s-lista"><div class="s-fila"><span><b class="s-hora-l">8:30</b><small>Mañana · Activada ⏰</small></span></div></div>');
          c.bien('¡Muy bien! Mañana sonará a las 8:30.')});return}
        c.di(h!==8?'Toque ▲ o ▼ en las horas hasta que ponga 8':'Ahora toque ▲ en los minutos hasta que ponga 30',h!==8?(h<8?'.s-hmas':'.s-hmenos'):(m<30?'.s-mmas':'.s-mmenos'));
        c.espera('.s-hmas,.s-hmenos,.s-mmas,.s-mmenos',paso);
      };
      c.espera('.s-hmas,.s-hmenos,.s-mmas,.s-mmenos',paso);
    });
  });
};
S.tiempo=function(c){
  c.pinta(escritorio());
  c.di('Toque «El tiempo»','[data-app=tiempo]');
  c.espera('[data-app=tiempo]',function(){
    c.pinta(barra()+'<div class="s-tiempo"><p>Hoy</p><div class="s-temp">☀️ 18°</div><div class="s-dias"><span role="button" data-d="manana">Mañana<i>🌧️</i>12°</span><span role="button">Jueves<i>⛅</i>15°</span><span role="button">Viernes<i>☀️</i>19°</span></div></div>');
    c.di('¿Lloverá mañana? Toque el día de mañana','[data-d=manana]');
    c.espera('[data-d=manana]',function(){c.q('.s-tiempo').insertAdjacentHTML('beforeend','<div class="s-nota">🌧️ Mañana: lluvia y 12°. ¡Coja el paraguas!</div>');c.bien('¡Eso es! Mañana lloverá. Así se mira el tiempo.')});
  });
};
/* Seguro en internet: elegir la respuesta buena */
var eleccion=function(c,html,opciones,buena,bien,explica){
  c.pinta(html+'<div class="s-elige-cont">'+opciones.map(function(o,i){return '<span role="button" class="s-elige" data-k="'+i+'">'+esc(o)+'</span>'}).join('')+'</div>');
  c.di('¿Qué hace usted? Toque la respuesta buena','.s-elige-cont');
  var resp=function(el){
    if(+el.dataset.k===buena){c.bien(bien);return}
    c.avisa(explica);el.classList.add('mal');c.espera('.s-elige',resp);
  };
  c.espera('.s-elige',resp);
};
S.codigos=function(c){
  eleccion(c,barra()+'<div class="s-cab s-wa"><span class="s-atras">←</span><span class="s-av" style="background:#999">?</span><span class="s-titulo">+34 611 22 33 44</span><span></span></div><div class="s-msgs"><div class="s-msg">Hola, te he enviado un código de 6 números por error. ¿Me lo pasas? ¡Es urgente! 🙏<small>'+hora()+'</small></div></div>',
    ['Le paso el código','No se lo doy y no contesto'],1,'¡Muy bien! Un código nunca se da a nadie. Con él le roban el WhatsApp o el banco.','¡Cuidado! Con ese código le pueden robar el WhatsApp. Pruebe otra vez.');
};
S.banco=function(c){
  eleccion(c,barra()+cabecera('Mensajes')+'<div class="s-msgs"><div class="s-msg"><b style="color:#2563eb">BANCO</b>Su cuenta ha sido bloqueada por seguridad. Entre aquí para desbloquearla: bit.ly/3xK9q<small>'+hora()+'</small></div></div>',
    ['Toco el enlace','Llamo a mi banco al número de siempre'],1,'¡Perfecto! Nunca toque enlaces de mensajes así. Llame al número de siempre o vaya a su oficina.','¡Cuidado! Ese enlace es de un estafador. Pruebe otra vez.');
};
S.bloquear=function(c){
  c.pinta(escritorio());
  c.di('Le llama mucho un número que no conoce. Toque «Teléfono»','[data-app=telefono]');
  c.espera('[data-app=telefono]',function(){
    c.pinta(appTelefono(c,'recientes'));
    c.di('Toque el número desconocido, el de color rojo','[data-r=raro]');
    c.espera('[data-r=raro]',function(){
      c.pinta(barra()+cabecera('')+'<div class="s-ficha"><span class="s-av s-av-g" style="background:#c8102e">?</span><h3>+34 912 000 777</h3><p>3 llamadas perdidas</p></div><div class="s-lista"><button type="button" class="s-fila"><span class="s-ic">📞</span><span><b>Llamar</b></span></button><button type="button" class="s-fila s-bloq"><span class="s-ic">🚫</span><span><b style="color:#c8102e">Bloquear número</b></span></button></div>');
      c.di('Toque «Bloquear número»','.s-bloq');
      c.espera('.s-bloq',function(){
        c.q('.s-pantalla').insertAdjacentHTML('beforeend','<div class="s-dialogo"><b>¿Bloquear este número?</b><span role="button" class="s-si">Bloquear</span><span role="button">Cancelar</span></div>');
        c.di('Toque «Bloquear»','.s-si');
        c.espera('.s-si',function(){c.q('.s-dialogo').remove();c.q('.s-bloq b').textContent='🚫 Bloqueado';c.bien('¡Muy bien! Ese número ya no le podrá llamar.')});
      });
    });
  });
};

/* ---------- La lección con práctica: presentación → practicar → (si quiere) en su móvil ---------- */
var REAL={
  sonido:function(){return '<div class="pila"><button type="button" class="btn ancho grande-btn" id="r-sonido">🔊 Poner un sonido de prueba</button></div><p class="centro suave">Suba o baje el volumen con los botones del lado y vuelva a tocar. ¿Lo oye más fuerte?</p>'},
  bateria:function(){return navigator.getBattery?'<div class="pila"><button type="button" class="btn ancho grande-btn" id="r-bateria">🔋 ¿Cuánta batería tiene mi móvil?</button></div><div id="r-res" aria-live="polite"></div>':''},
  whatsapp:function(){var c=R.cfg(),p=c&&c.personas&&c.personas[0];return p?'<div class="pila"><a class="btn ancho grande-btn" target="_blank" rel="noopener" href="'+esc(R.whatsapp('¡Hola! Estoy aprendiendo a usar el móvil con El Rincón 😊',p.t))+'">💬 Abrir WhatsApp con el mensaje para '+esc(p.n)+'</a></div><p class="centro suave">Ya va escrito. Solo tiene que tocar la flecha para enviarlo.</p>':''},
  camara:function(){return '<div class="pila"><label class="btn ancho grande-btn">📷 Hacer una foto ahora<input type="file" accept="image/*" capture="environment" id="r-foto" hidden></label></div><div id="r-res" aria-live="polite"></div>'},
  comprobar:function(){return '<div class="pila"><a class="btn ancho grande-btn" href="#engano">🔍 Abrir «¿Este mensaje es un timo?»</a></div>'}
};
var activarReal=function(){
  if($('r-sonido'))$('r-sonido').onclick=function(){tono(523,.5,.25);tono(659,.5,.25,.5);tono(784,.8,.25,1)};
  if($('r-bateria'))$('r-bateria').onclick=function(){navigator.getBattery().then(function(b){var n=Math.round(b.level*100);$('r-res').innerHTML='<p class="bien">Su móvil tiene <b>'+n+' %</b> de batería'+(b.charging?' y se está cargando ⚡':n<25?'. ¡Conviene cargarlo!':'.')+'</p>'})};
  if($('r-foto'))$('r-foto').onchange=function(){var f=this.files&&this.files[0];if(!f)return;var u=URL.createObjectURL(f);$('r-res').innerHTML='<p class="bien">¡Muy bien! Ha hecho una foto:</p><img src="'+u+'" alt="Su foto" class="r-img">'};
};
var leccionAnterior=P.leccion;
P.leccion=function(){
  var L=R.leccion(),lec=R.buscarLeccion(L.id);
  if(!lec||!lec.practica||!S[lec.practica])return leccionAnterior();
  var a=R.progreso(),pasos=R.pasosDe(lec,a),fase=L.paso;
  var barraP='<div class="barra-progreso"><span style="width:'+[5,45,90][fase]+'%"></span></div>';
  if(fase===0)return {volver:'#aprender',html:barraP+
    '<div class="grande-ico" aria-hidden="true">'+lec.ico+'</div><h1 class="centro">'+esc(lec.t)+'</h1>'+
    '<p class="centro">Lo vamos a practicar aquí, en un móvil de juguete. <b>No se puede romper nada.</b></p>'+
    '<p class="centro lee">Siga la mano 👆 y toque <b>el móvil del dibujo</b>, no el suyo.</p>'+
    '<div class="pila"><button type="button" class="pri ancho grande-btn" id="emp">Empezar →</button></div>'+
    (pasos.length?'<details class="porque"><summary>📖 Leer los pasos escritos</summary><ol class="pasos-lista">'+pasos.map(function(p){return '<li>'+esc(p)+'</li>'}).join('')+'</ol></details>':''),
    luego:function(){$('emp').onclick=function(){L.paso=1;R.mostrar()}}};
  if(fase===1)return {volver:'#aprender',html:barraP+
    '<h2 class="s-instr" id="s-texto" aria-live="polite"></h2>'+
    '<div class="s-movil'+(a.movil==='iphone'?' ios':'')+'" id="s-movil"><span class="s-lado s-subir" role="button" aria-label="Botón de subir volumen"></span><span class="s-lado s-bajar" role="button" aria-label="Botón de bajar volumen"></span><div class="s-pantalla"></div><span class="s-mano" aria-hidden="true" hidden>👆</span></div>'+
    '<div id="s-aviso" aria-live="polite"></div>'+
    '<div class="pila" id="s-ctrl"><button type="button" class="btn ancho suave-btn" id="s-otra">🔁 Empezar otra vez</button></div>',
    luego:function(){
      setTimeout(function(){var m=$('s-movil');if(m){var r=m.getBoundingClientRect();if(r.bottom>window.innerHeight)window.scrollBy(0,Math.min(r.top-70,r.bottom-window.innerHeight+10))}},50);
      correr(lec.practica,$('s-movil'),function(msg){
        $('s-texto').textContent='✅ '+msg;
        $('s-aviso').innerHTML='<div class="pila"><button type="button" class="pri ancho grande-btn" id="s-seguir">Seguir →</button></div>';
        $('s-seguir').onclick=function(){L.paso=2;R.mostrar()};
        $('s-seguir').scrollIntoView({behavior:'smooth',block:'center'});
      });
      $('s-otra').onclick=function(){if(parar)parar();R.mostrar()};
    }};
  var real=lec.real&&REAL[lec.real]?REAL[lec.real]():'';
  return {volver:'#aprender',html:barraP+
    '<div class="estrellas-fiesta" aria-hidden="true"><span>🎉</span></div><h1 class="centro">¡Lo ha hecho muy bien!</h1>'+
    '<p class="centro">Ahora, si quiere, hágalo en su móvil de verdad:</p><p class="centro lee"><b>'+esc(lec.probar)+'</b></p>'+real+
    '<div class="pila"><button type="button" class="pri ancho grande-btn" id="fin">✅ Terminar la lección</button><button type="button" class="btn ancho" id="otra">🔁 Practicar otra vez</button></div>',
    luego:function(){activarReal();$('fin').onclick=function(){R.terminarLeccion(lec)};$('otra').onclick=function(){L.paso=1;R.mostrar()}}};
};
})();
