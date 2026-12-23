/* El Rincón · Sin emojis (rediseño de diciembre de 2026)
   Cambia cada emoji de las pantallas por un dibujo de línea propio, del color del texto.
   Si un emoji no tiene dibujo, se quita (el texto ya dice lo que es).
   No toca: el móvil de juguete de las clases (.s-movil, imita un móvil de verdad), las cartas del
   juego de Parejas (los dibujos son el juego), las caritas de la opinión ni la manzana del iPhone.
   Para añadir un dibujo: el trazo en DIB y el emoji en EMOJI. */
(function(){
'use strict';
var DIB={
  repetir:'<path d="M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>',
  mandar:'<path d="M21 3L3 10.5l7 2.5 2.5 7z"/><path d="M21 3L10 13"/>',
  buscar:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
  foto:'<path d="M3 8.5a2 2 0 0 1 2-2h2.5L9 4h6l1.5 2.5H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.8"/>',
  movil:'<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  copiar:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h2"/>',
  mas:'<path d="M12 5v14M5 12h14"/>',
  menos:'<path d="M5 12h14"/>',
  hecho:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  voz:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" class="lleno"/><path d="M15.5 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
  llamar:'<path d="M5 4h3.5L10 8.5l-2.2 1.4a11 11 0 0 0 6.3 6.3l1.4-2.2 4.5 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  sitio:'<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  guardar:'<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  parar:'<rect x="6" y="6" width="12" height="12" rx="2.5" class="lleno"/>',
  cerrar:'<path d="M6 6l12 12M18 6L6 18"/>',
  atras:'<path d="M15 5l-7 7 7 7"/>',
  imprimir:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
  luz:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
  pastilla:'<g transform="rotate(-45 12 12)"><rect x="3" y="8.5" width="18" height="7" rx="3.5"/><path d="M12 8.5v7"/></g>',
  cita:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  alarma:'<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4.2l2.8 1.8M4 5l3-2.5M20 5l-3-2.5"/>',
  apuntar:'<path d="M4 20l1-4.5L16 4.5a2 2 0 0 1 3 0l.5.5a2 2 0 0 1 0 3L8.5 19z"/><path d="M14 7l3 3"/>',
  leer:'<path d="M3 5.5c3-1 6-1 9 1 3-2 6-2 9-1V19c-3-1-6-1-9 1-3-2-6-2-9-1z"/><path d="M12 6.5V20"/>',
  mensaje:'<path d="M4 5h16v11H9l-5 4z"/>',
  imagen:'<rect x="3" y="4.5" width="18" height="15" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5.5-5.5L5 20"/>',
  microfono:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
  pausa:'<path d="M9 5.5v13M15 5.5v13"/>',
  dado:'<rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="9" cy="9" r="1.3" class="lleno"/><circle cx="15" cy="15" r="1.3" class="lleno"/><circle cx="12" cy="12" r="1.3" class="lleno"/>',
  gente:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.6"/><path d="M15.5 14.2A5 5 0 0 1 21 19"/>',
  mano:'<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4a1.5 1.5 0 0 1 3 0v7M14 10.5V5.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7 6 6 0 0 1-5.2-3L3 14.5a1.6 1.6 0 0 1 2.6-1.8L8 15"/>',
  estrella:'<path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6-4.5-4.2 6.1-.8z" class="lleno estrella"/>',
  candado:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  senal:'<path d="M4 19v-2M9 19v-5M14 19v-8M19 19V5"/>',
  alerta:'<path d="M12 3.5l9 16H3z"/><path d="M12 10v4.5M12 17.2v.1"/>',
  noticias:'<path d="M4 5h13v14H6a2 2 0 0 1-2-2z"/><path d="M17 9h3v8a2 2 0 0 1-2 2M7 9h7M7 12.5h7M7 16h4"/>',
  radio:'<path d="M7 8l10-4"/><rect x="3" y="8" width="18" height="12" rx="2.5"/><circle cx="15.5" cy="14" r="2.6"/><path d="M6.5 12h3M6.5 15h3"/>',
  ayuda:'<path d="M5 9a7 7 0 0 1 14 0c0 3-2 4.5-4 5.5-1.2.6-2 1.4-2 2.5"/><path d="M12 20.5v.1"/>',
  balon:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5l3.6 2.6-1.4 4.2H9.8l-1.4-4.2z"/><path d="M12 3.5v4M15.6 10.1l4-1.4M14.2 14.3l2.4 3.6M9.8 14.3l-2.4 3.6M8.4 10.1l-4-1.4"/>',
  flor:'<circle cx="12" cy="9" r="2.4"/><path d="M12 6.6c0-3 3.6-3 3.6-.6S13.4 8.4 12 6.6zM12 6.6c0-3-3.6-3-3.6-.6S10.6 8.4 12 6.6zM14.4 9c3 0 3 3.6.6 3.6S12.6 10.4 14.4 9zM9.6 9c-3 0-3 3.6-.6 3.6S11.4 10.4 9.6 9z"/><path d="M12 11.4V21M12 17c-2.5-.3-4-1.8-4.5-4M12 18c2.5-.3 4-1.8 4.5-4"/>',
  musica:'<path d="M9 18V5.5l11-2v12.5"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  letra:'<path d="M3 19L8.5 5 14 19M5 14.5h7"/><path d="M15.5 19l3-8 3 8M16.7 16h3.6"/>',
  pasos:'<path d="M4 6.5l1.5 1.5L8 5M4 12.5l1.5 1.5L8 11M4 18.5l1.5 1.5L8 17M12 6.5h9M12 12.5h9M12 18.5h9"/>',
  carta:'<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6.5L20.500 7"/>',
  tarta:'<path d="M4 20h16M5 20v-7h14v7M5 16c2 1.500 3 1.500 4.700 0s3-1.500 4.600 0 2.700 1.500 4.700 0M12 13V9"/><path d="M12 4.500v1.500"/>',
  enlace:'<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>',
  ojo:'<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>',
  caja:'<rect x="4" y="4" width="16" height="16" rx="3"/>',
  bateria:'<rect x="3" y="7.5" width="16" height="9" rx="2"/><path d="M21.5 10.5v3M6.5 10.5v3M10 10.5v3"/>'
};
var EMOJI={'🔁':'repetir','🔄':'repetir','🔀':'repetir','📲':'mandar','🔍':'buscar','🔎':'buscar','🕵':'buscar','📷':'foto','📸':'foto','📱':'movil','📋':'copiar',
  '➕':'mas','➖':'menos','✅':'hecho','👍':'hecho','🔊':'voz','📞':'llamar','📍':'sitio','💾':'guardar','⏹':'parar',
  '🖨':'imprimir','🔦':'luz','🔆':'luz','💊':'pastilla','🩺':'cita','📅':'cita','⏰':'alarma','✏':'apuntar',
  '✍':'apuntar','📖':'leer','💬':'mensaje','🖼':'imagen','🔋':'bateria','🎤':'microfono','🎙':'microfono','⏸':'pausa','🎲':'dado',
  '👥':'gente','🤝':'gente','👪':'gente','🙋':'mano','👋':'mano','⭐':'estrella','🌟':'estrella','🔒':'candado','📶':'senal','🚨':'alerta','⚠':'alerta',
  '📰':'noticias','📻':'radio','📡':'radio','🔶':'radio','💯':'radio','⚽':'balon','🌻':'flor','🌼':'flor','🎭':'musica','🎶':'musica','🎵':'musica','🎻':'musica','🎸':'musica','❓':'ayuda','🆘':'ayuda',
  '🔠':'letra','🧭':'pasos','💌':'carta','🎂':'tarta','🔗':'enlace','👀':'ojo','⬜':'caja'};
var NO_TOCAR='.s-movil,.parejas,.caras,.planta-grande,[data-m=iphone] .ico,script,style,svg';
var SOLO_TEXTO={TEXTAREA:1,INPUT:1,OPTION:1,TITLE:1};
/* Se construye con new RegExp para que un móvil antiguo que no lo entienda no rompa nada: se queda con los emojis */
var RE,BANDERA;
try{RE=new RegExp('[\\u{1F1E6}-\\u{1F1FF}]{2}\\s?|\\p{Extended_Pictographic}(?:\\uFE0F|\\u200D\\p{Extended_Pictographic})*\\uFE0F?\\s?','gu');BANDERA=new RegExp('^[\\u{1F1E6}-\\u{1F1FF}]','u')}catch(e){return}
var dibujo=function(n){var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','ico-btn');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.setAttribute('focusable','false');s.innerHTML=DIB[n];return s};
var limpiarTexto=function(t){
  var el=t.parentElement;if(!el||el.closest(NO_TOCAR))return;
  var v=t.nodeValue;RE.lastIndex=0;if(!RE.test(v))return;RE.lastIndex=0;
  if(SOLO_TEXTO[el.tagName]){t.nodeValue=v.replace(RE,'');return}
  var frag=document.createDocumentFragment(),ult=0,m;
  while((m=RE.exec(v))){
    if(m.index>ult)frag.appendChild(document.createTextNode(v.slice(ult,m.index)));
    var base=m[0].replace(/[\uFE0F\s]/g,'').split('\u200D')[0],n=BANDERA.test(base)?'sitio':EMOJI[base];
    if(n)frag.appendChild(dibujo(n));
    ult=m.index+m[0].length;
    /* Dibujo solo, o con un punto detrás: sin hueco a la derecha */
    if(n&&(!v.trim().slice(m[0].trim().length)||/^([.,;:)»]|$)/.test(v.slice(ult))))frag.lastChild.setAttribute('class','ico-btn junto');
  }
  if(ult<v.length)frag.appendChild(document.createTextNode(v.slice(ult)));
  t.parentNode.replaceChild(frag,t);
};
var repasar=function(raiz){
  if(raiz.nodeType===3){limpiarTexto(raiz);return}
  if(raiz.nodeType!==1||raiz.closest(NO_TOCAR))return;
  var w=document.createTreeWalker(raiz,NodeFilter.SHOW_TEXT,null),lista=[],n;
  while((n=w.nextNode()))lista.push(n);
  lista.forEach(limpiarTexto);
};
var arrancar=function(){
  repasar(document.body);
  new MutationObserver(function(cambios){
    cambios.forEach(function(c){
      if(c.type==='characterData')limpiarTexto(c.target);
      else c.addedNodes.forEach(repasar);
    });
  }).observe(document.body,{childList:true,subtree:true,characterData:true});
};
if(document.body)arrancar();else document.addEventListener('DOMContentLoaded',arrancar);
})();
