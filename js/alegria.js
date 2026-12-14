/* El Rincón — «que tenga vida», sin añadir nada que aprender:
   1. El cielo del inicio cambia con la hora (sol, luna) y con nubes si está nublado. Sin nada que caiga ni parpadee.
   2. Una frase distinta cada día bajo la fecha (fiestas, su santo, el tiempo).
   3. Celebraciones: confeti y un sonido suave al terminar una partida o una clase.
   4. La sorpresa del día en el inicio: una adivinanza o un chiste (1 ⭐ la primera vez al día).
   Se carga después de las demás piezas y solo añade cosas por encima. */
(function(){'use strict';
/* Regalo dibujado a mano para la sorpresa del día */
var REGALO='<svg viewBox="0 0 48 48"><rect x="8" y="21" width="32" height="21" rx="3" fill="#e4572e"/><rect x="5" y="14" width="38" height="9" rx="2.5" fill="#f0734f"/><rect x="21" y="14" width="6" height="28" fill="#ffc83d"/><path d="M24 14c-3-7-11-9-12-4s7 4 12 4zM24 14c3-7 11-9 12-4s-7 4-12 4z" fill="none" stroke="#ffc83d" stroke-width="3" stroke-linejoin="round"/></svg>';
var R=window.R,P=R.P,st=R.st,esc=R.esc,$=R.$,D=window.RINCON||{};
/* La fecha se mira cada vez que se abre el inicio (por si el móvil se queda con la web abierta de un día para otro) */
var hoy,dm,diaDelAno;
var ponerFecha=function(){hoy=new Date();dm=hoy.getDate()+'-'+(hoy.getMonth()+1);diaDelAno=Math.floor((hoy-new Date(hoy.getFullYear(),0,0))/864e5)};
ponerFecha();
var quitaTildes=function(t){return String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')};

/* ---------- Cómo está el cielo ---------- */
var momento=function(){var h=new Date().getHours();return h>=7&&h<13?'manana':h>=13&&h<19?'tarde':h>=19&&h<21?'atardecer':'noche'};
var tiempoGuardado=function(){var t=st.get('tiempo',null);return t&&t.ahora&&Date.now()-t.cuando<6*36e5?t:null};
var clima=function(){
  var t=tiempoGuardado();if(!t)return '';var c=t.ahora.c;
  if(c>=71&&c<=77||c===85||c===86)return 'nieve';
  if(c>=51&&c<=67||c>=80&&c<=82||c>=95)return 'lluvia';
  if(c===3||c===45||c===48)return 'nubes';
  return '';
};

/* Lo que se dibuja encima del paisaje (solo en el estilo Ilustrado, que es el de casi todos) */
/* Sencillo y quieto: solo sol de día, luna de noche y nubes si está nublado. Nada cae ni parpadea. */
var adornos=function(mom,cli){
  var o='';
  if(mom==='noche')o+='<span class="v-luna"></span>';
  else if(!cli)o+='<span class="v-sol"></span>';
  if(cli)o+='<span class="v-nube n1"></span><span class="v-nube n2"></span>';
  return '<div class="v-cielo" aria-hidden="true">'+o+'</div>';
};

/* ---------- La frase del día ---------- */
var fraseDelDia=function(){
  var c=R.cfg()||{},nombres=quitaTildes(c.nombre).split(/[^a-zñ]+/),san=(D.santos||{})[dm];
  var madre=hoy.getMonth()===4&&hoy.getDay()===0&&hoy.getDate()<=7;
  var opciones=[];
  if(san&&san.n.some(function(x){return nombres.indexOf(x)>=0}))return '🎉 ¡Hoy es '+san.t+'! Muchas felicidades por su santo.';
  if(madre)return '💐 Hoy es el Día de la Madre.';
  if((D.fiestas||{})[dm])return D.fiestas[dm];
  var t=tiempoGuardado(),l=c.lugar;
  if(t&&l){var d=t.dias&&t.dias[0],cl=clima(),T=t.ahora.t,donde=T+'° en '+(l.n==='su zona'?'su zona':l.n)+'. ';
    opciones.push(cl==='nieve'?'❄️ '+donde+'Está nevando: mejor quedarse calentito.':
      (cl==='lluvia'||d&&d.ll>=60)?'☂️ '+donde+'Coja el paraguas si sale.':
      T>=30?'🥵 '+donde+'Beba agua y busque la sombra.':T<=5?'🧣 '+donde+'Abríguese bien si sale.':
      cl==='nubes'?'☁️ '+donde+'Día nublado, pero tranquilo.':'🌤️ '+donde+'Buen día para dar un paseo.');}
  if(san)opciones.push('📅 Hoy es '+san.t+'.');
  if(!opciones.length)opciones=['😊 Que pase un buen día.','☕ ¿Un cafecito y una partida?','🌻 Hoy es un buen día para llamar a alguien.','💛 Nos alegra verle por aquí.'];
  return opciones[diaDelAno%opciones.length];
};

/* ---------- Dar vida al inicio ---------- */
var vestirInicio=function(){
  var cab=document.querySelector('#app .cab');if(!cab)return;
  var tema=document.documentElement.getAttribute('data-tema')||'b';
  /* La frase, una sola vez */
  if(!document.querySelector('.frase-dia')){
    var f=fraseDelDia();
    /* Debajo de los botones grandes, para que los 4 sigan viéndose sin bajar */
    var fa=document.querySelector('#app .familia');if(fa)fa.insertAdjacentHTML('beforebegin','<p class="frase-dia">'+esc(f)+'</p>')
  }
  if(tema!=='b')return;
  var mom=momento(),cli=clima();
  cab.setAttribute('data-momento',mom);cab.setAttribute('data-clima',cli);
  var viejo=cab.querySelector('.v-cielo');if(viejo)viejo.remove();
  /* Si hay fotos de pueblos, una cada día de fondo (con una sombra para que el saludo se lea bien) */
  var fotos=D.fotosInicio||[];
  if(fotos.length){
    var f=fotos[diaDelAno%fotos.length],osc=mom==='noche'?'.45,.75':'.15,.62';
    cab.classList.add('con-foto');
    document.documentElement.classList.add('foto-arriba');
    cab.style.backgroundImage='linear-gradient(rgba(0,0,0,'+osc.split(',')[0]+'),rgba(0,0,0,'+osc.split(',')[1]+')),url("'+f.f+'")';
    if(!cab.querySelector('.foto-pie'))cab.insertAdjacentHTML('beforeend','<small class="foto-pie">📍 '+esc(f.lugar||'')+(f.autor?' · Foto: '+esc(f.autor)+(f.web?' ('+esc(f.web)+')':''):(f.web?' · Foto: '+esc(f.web):''))+'</small>');
    return;
  }
  cab.insertAdjacentHTML('afterbegin',adornos(mom,cli));
};
/* La barra de arriba (Volver / Escuchar) va encima de la foto solo en el inicio */
window.addEventListener('hashchange',function(){if(location.hash!=='#inicio'&&location.hash!=='')document.documentElement.classList.remove('foto-arriba')});
var inicioBase=P.inicio;
P.inicio=function(){
  ponerFecha();
  var v=inicioBase.apply(this,arguments);if(!v)return v;
  var luego=v.luego;
  v.luego=function(){
    if(luego)luego.apply(this,arguments);
    vestirInicio();
    /* Si el tiempo llega un poco después, se vuelve a mirar el cielo (y la frase, si aún no había tiempo) */
    setTimeout(function(){if(location.hash==='#inicio'||location.hash===''){var f=document.querySelector('.frase-dia');if(f&&!tiempoGuardado.antes&&tiempoGuardado())f.remove();vestirInicio()}},2500);
  };
  tiempoGuardado.antes=!!tiempoGuardado();
  return v;
};

/* La bienvenida, con una foto de manos (abuelo y nieto) que da calidez */
var bienvenidaBase=P.bienvenida;
if(bienvenidaBase)P.bienvenida=function(){
  var v=bienvenidaBase.apply(this,arguments),fb=D.fotoBienvenida;
  if(v&&fb&&fb.f){
    v.html='<div class="foto-bienvenida" role="img" aria-label="Las manos de un abuelo y su nieto" style="background-image:url(\''+fb.f+'\')"></div>'+v.html;
    /* Los dos botones tienen que verse sin bajar: si no caben, la foto se encoge, y si queda muy pequeña, se quita */
    var luego=v.luego;v.luego=function(){
      if(luego)luego.apply(this,arguments);
      var foto=document.querySelector('.foto-bienvenida'),bs=document.querySelectorAll('.eleccion .btn'),ult=bs[bs.length-1];
      if(!foto||!ult)return;
      var sobra=ult.getBoundingClientRect().bottom+12-innerHeight;
      if(sobra>0){var h=foto.getBoundingClientRect().height-sobra;if(h<80)foto.remove();else foto.style.height=h+'px'}
    };
  }
  return v;
};

/* ---------- Celebrar ---------- */
var sonar=function(){
  try{
    var C=window.AudioContext||window.webkitAudioContext;if(!C)return;
    var ctx=sonar.ctx||(sonar.ctx=new C());if(ctx.state==='suspended')ctx.resume();
    [523.25,659.25,783.99,1046.5].forEach(function(f,i){
      var o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*0.11;
      o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(0.07,t+0.02);g.gain.exponentialRampToValueAtTime(0.0008,t+0.45);
      o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+0.5);
    });
  }catch(e){}
};
var fiesta=function(suave){
  if(!suave)sonar();
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var cols=['#ff4d6d','#ffb703','#3a86ff','#2ec4b6','#8338ec','#fb5607'],c=document.createElement('div');
  c.className='confeti';c.setAttribute('aria-hidden','true');
  var n=suave?24:60,o='';
  for(var i=0;i<n;i++)o+='<i style="left:'+(Math.random()*100)+'%;background:'+cols[i%cols.length]+';animation-delay:'+(Math.random()*0.5).toFixed(2)+'s;animation-duration:'+(1.6+Math.random()*1.4).toFixed(2)+'s;--giro:'+(Math.random()*720-360).toFixed(0)+'deg;--lado:'+(Math.random()*80-40).toFixed(0)+'px"></i>';
  c.innerHTML=o;document.body.appendChild(c);setTimeout(function(){c.remove()},3400);
};
R.fiesta=fiesta;
/* Al terminar una partida y al terminar una clase (solo una vez por cada final) */
['fin','bien'].forEach(function(k){
  var base=P[k];if(!base)return;var ultimo=null;
  P[k]=function(){
    var v=base.apply(this,arguments);if(!v)return v;
    var marca=k+'|'+st.get('estrellas',0);
    var luego=v.luego;v.luego=function(){if(luego)luego.apply(this,arguments);if(ultimo!==marca){ultimo=marca;setTimeout(function(){fiesta()},250)}};
    return v;
  };
});

/* ---------- La sorpresa del día ---------- */
var sorpresaDeHoy=function(){
  var ad=D.adivinanzas||[],ch=D.chistes||[];
  if(!ad.length&&!ch.length)return null;
  var esAd=diaDelAno%2===0&&ad.length||!ch.length,l=esAd?ad:ch;
  var x=l[Math.floor(diaDelAno/2)%l.length];
  return {tipo:esAd?'adivinanza':'chiste',q:x[0],a:x[1]};
};
R.EXTRAS.push(function(){
  var s=sorpresaDeHoy();if(!s)return '';
  var vista=st.get('sorpresaDia','')===R.hoyK();
  return '<button type="button" class="sorpresa'+(vista?' vista':'')+'" id="sorpresa" data-paso="0"><span class="s-ico" aria-hidden="true">'+REGALO+'</span><span class="s-txt"><b>'+(vista?'Su sorpresa de hoy':'¡Tiene una sorpresa!')+'</b><small>Toque para verla</small></span></button>';
});
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('#sorpresa');if(!b)return;
  var s=sorpresaDeHoy(),paso=+b.dataset.paso;
  if(paso===0){
    b.dataset.paso='1';
    b.innerHTML='<span class="s-ico" aria-hidden="true">'+(s.tipo==='adivinanza'?'🤔':'😄')+'</span><span class="s-txt"><small>'+(s.tipo==='adivinanza'?'Adivina, adivinanza':'Un chiste para hoy')+'</small><b>'+esc(s.q)+'</b><small class="s-pista">'+(s.tipo==='adivinanza'?'Piénselo… y toque para ver la solución':'Toque para ver el final')+'</small></span>';
    if(st.get('sorpresaDia','')!==R.hoyK()){st.set('sorpresaDia',R.hoyK());R.ganar(1);R.marcarDia();b.dataset.gano='1'}
  }else if(paso===1){
    b.dataset.paso='2';
    b.querySelector('.s-pista').outerHTML='<span class="s-sol">'+esc(s.a)+'</span><small>'+(b.dataset.gano?'⭐ +1 estrella por la sorpresa de hoy. ':'')+'¡Mañana, otra!</small>';
    fiesta(true);
  }
});
})();
