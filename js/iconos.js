/* El Rincón · Dibujos de los botones (14/12/2026)
   Cambia el emoji del principio de botones, títulos y avisos por un dibujo de línea propio,
   todos con el mismo trazo. Para añadir uno: dibujo en DIB y emoji en EMOJI.
   No toca el móvil de juguete (.s-movil), que imita los iconos de un móvil de verdad. */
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
  bateria:'<rect x="3" y="7.5" width="16" height="9" rx="2"/><path d="M21.5 10.5v3M6.5 10.5v3M10 10.5v3"/>'
};
var EMOJI={'🔁':'repetir','🔄':'repetir','🔀':'repetir','📲':'mandar','🔍':'buscar','📷':'foto','📱':'movil','📋':'copiar',
  '＋':'mas','➕':'mas','➖':'menos','✅':'hecho','✓':'hecho','🔊':'voz','📞':'llamar','📍':'sitio','💾':'guardar','⏹':'parar',
  '✕':'cerrar','←':'atras','🖨':'imprimir','🔦':'luz','🔆':'luz','💊':'pastilla','🩺':'cita','⏰':'alarma','✏':'apuntar',
  '✍':'apuntar','📖':'leer','💬':'mensaje','🖼':'imagen','🔋':'bateria','🎤':'microfono','⏸':'pausa','🎲':'dado'};
var dibujo=function(n){return '<svg class="ico-btn" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+DIB[n]+'</svg>'};
var claves=Object.keys(EMOJI).sort(function(a,b){return b.length-a.length});
var DONDE='.btn,button,summary,h2,.aviso-inicio>span,.alarma-hora span,.tira span';
var primerTexto=function(el){
  var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null),n;
  while((n=w.nextNode())){if(n.nodeValue.trim())return n}
  return null;
};
var vestir=function(el){
  if(el.dataset.ico||el.closest('.s-movil'))return;
  el.dataset.ico='1';
  var t=primerTexto(el);if(!t)return;
  var v=t.nodeValue,i=v.search(/\S/),resto=v.slice(i);
  for(var k=0;k<claves.length;k++){
    if(resto.indexOf(claves[k])===0){
      var despues=resto.slice(claves[k].length).replace(/^️/,'').replace(/^\s+/,'');
      var tmp=document.createElement('span');tmp.innerHTML=dibujo(EMOJI[claves[k]]);
      t.parentNode.insertBefore(tmp.firstChild,t);
      t.nodeValue=despues; /* el hueco lo pone el estilo (gap o margen) */
      /* si el emoji iba solo dentro de un <span aria-hidden>, el span queda vacío: se quita */
      if(!despues&&t.parentNode!==el&&t.parentNode.textContent.trim()===''&&t.parentNode.getAttribute('aria-hidden')==='true'){var sp=t.parentNode,svg=sp.querySelector('svg');sp.parentNode.insertBefore(svg,sp);sp.remove()}
      return;
    }
  }
};
var repasar=function(raiz){
  if(!raiz||raiz.nodeType!==1)return;
  if(raiz.matches&&raiz.matches(DONDE))vestir(raiz);
  raiz.querySelectorAll(DONDE).forEach(vestir);
};
repasar(document.body);
new MutationObserver(function(cambios){
  cambios.forEach(function(c){c.addedNodes.forEach(function(n){
    if(n.nodeType===1&&n.closest('.s-movil'))return;
    if(n.nodeType===1)repasar(n);
    /* si han cambiado el texto de dentro de un botón ya vestido, se mira otra vez */
    var dentro=n.parentNode&&n.parentNode.nodeType===1?n.parentNode.closest(DONDE):null;
    if(dentro&&n.nodeName.toLowerCase()!=='svg'){delete dentro.dataset.ico;vestir(dentro)}
  })});
}).observe(document.body,{childList:true,subtree:true});
})();
