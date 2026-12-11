/* El Rincón — «¿Es un engaño?»: reglas para revisar un mensaje.
   No usa inteligencia artificial: busca señales típicas de engaño y les da puntos.
   - Muy grave (3 puntos): con una sola ya sale ROJO.
   - Grave (2 puntos): una sola sale AMARILLO; dos o más, ROJO.
   - Leve (1 punto): AMARILLO.
   Sin señales sale VERDE, pero nunca decimos «está bien»: orienta, no garantiza.
   Para añadir palabras, basta con tocar las listas de abajo (sin tildes y en minúsculas). */
(function(raiz){
'use strict';

/* Quita tildes y pasa a minúsculas para que «Mamá» y «mama» sean lo mismo */
var normal=function(s){return String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase()};

var FAMILIA=/\b(mama|mami|papa|papi|abuel[oa]s?|abu|yay[oa]|hij[oa]|niet[oa]|soy tu (hij[oa]|niet[oa]|sobrin[oa]|herman[oa]))\b/;
var DINERO=new RegExp([
  '\\b(bizum|transferencia|transfiere(me)?|ingresa(r|me)?|ingreso|euros?|pavos|pelas|pasta|dinero|pasta|tarjeta regalo|paysafecard|recarga(r)?|abona(r)?|abone|tasas?|pago|pagos|pagar|pague|paga(me)?)\\b',
  '\\d+([.,]\\d+)?\\s?(€|eur\\b|euros?\\b|pavos\\b|pelas\\b|e\\b)',
  '€',
  '\\b(necesito|prestame|dejame|mandame|enviame|pasame|hazme)\\s+(un\\s+)?(\\d+|dinero|pasta|algo de dinero|un bizum|una transferencia)'
].join('|'));
var CLAVES=/\b(contrasena|clave|claves|pin|cvv|cvc|codigo|codigos|numero de (la )?tarjeta|datos bancarios|datos de (la|su|tu) tarjeta|iban|coordenadas|verifica(r)? (tu|su) (cuenta|identidad)|confirma(r)? (tus|sus) datos|actualiza(r)? (tus|sus) datos|foto de(l| su| tu) dni)\b/;
var NUMERO_NUEVO=/(numero nuevo|nuevo numero|movil nuevo|nuevo movil|telefono nuevo|este es mi numero|se me ha (roto|caido|perdido|mojado|estropeado)|he perdido (el|mi) movil|guarda (este|mi) numero|escribeme (a|por) (este|aqui))/;
var SECRETO=/(no se lo (digas|cuentes)|no lo (digas|cuentes|comentes)|no (le )?digas nada|entre tu y yo|confidencial|que no se entere|no cuelgue|no cuelgues)/;
var CONTROL_REMOTO=/\b(anydesk|teamviewer|quicksupport|quick support|rustdesk|supremo|apk)\b/;
var PRISA=/(urgente|urgencia|emergencia|inmediat|hoy mismo|ahora mismo|lo antes posible|cuanto antes|rapido|\b24 ?h|\b48 ?h|bloquead|suspendid|desactivad|caduca|ultimo aviso|de lo contrario|sancion|multa|embargo|denuncia|accidente|hospital|detenid|comisaria)/;
var PREMIO=/\b(premio|has ganado|ha ganado|ganador|ganadora|herencia|sorteo|reembolso|devolucion|regalo|gratis|cupon|seleccionad[oa]|enhorabuena)\b/;
var INVERSION=/\b(invierte|invertir|inversion|cripto|criptomoneda|bitcoin|trading|rentabilidad|duplica(r)? (tu|su) dinero|gana(r)? dinero|ingresos? extra|desde casa)\b/;
var INSTALAR=/\b(descarga(r|te)?|instala(r)?|actualiza(r)?) (esta |la |nuestra |una )?(app|aplicacion|programa)\b/;
var ENLACE=/(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|es|net|org|info|top|xyz|link|site|online|click|shop|icu|buzz|live|app|me|cc|ru|cn)\b)/;
var ENLACE_RARO=/(bit\.ly|tinyurl|is\.gd|t\.co\/|cutt\.ly|shorturl|rebrand\.ly|ow\.ly|\.(top|xyz|link|site|online|click|shop|icu|buzz|cc|ru|cn)\b|https?:\/\/\d+\.\d+\.\d+\.\d+)/;
var ESPECIAL=/\b(80[3-7]|905|118\d{2})\s?\d{2}\s?\d{2}\s?\d{2}\b/;

/* Empresas y organismos que más se suplantan, con la palabra que debería ir en su dirección */
var EMPRESAS=[
  ['correos','correos'],['hacienda','agenciatributaria'],['agencia tributaria','agenciatributaria'],['seguridad social','seg-social'],
  ['dgt','dgt'],['trafico','dgt'],['policia','policia'],['guardia civil','guardiacivil'],
  ['bbva','bbva'],['santander','santander'],['caixabank','caixabank'],['la caixa','caixabank'],['sabadell','sabadell'],['ibercaja','ibercaja'],
  ['unicaja','unicaja'],['kutxabank','kutxabank'],['abanca','abanca'],['bankinter','bankinter'],['ing direct','ing'],['openbank','openbank'],['cajamar','cajamar'],
  ['amazon','amazon'],['netflix','netflix'],['paypal','paypal'],['apple','apple'],['microsoft','microsoft'],['google','google'],['whatsapp','whatsapp'],
  ['endesa','endesa'],['iberdrola','iberdrola'],['naturgy','naturgy'],['repsol','repsol'],
  ['movistar','movistar'],['vodafone','vodafone'],['orange','orange'],['yoigo','yoigo'],['digi','digi'],
  ['seur','seur'],['mrw','mrw'],['dhl','dhl'],['gls','gls'],['ups','ups'],['ctt','ctt']
];
var CORREO_PERSONAL=/@(gmail|googlemail|hotmail|outlook|live|msn|yahoo|ymail|icloud|me|aol|proton|protonmail|gmx|terra|telefonica)\./;

/* ¿Una palabra parece escrita al azar? (pocas vocales, muchas consonantes seguidas, números metidos entre letras) */
var alAzar=function(p){
  p=normal(p).replace(/[^a-z0-9]/g,'');
  if(p.length<5)return false;
  var letras=p.replace(/\d/g,'');
  if(/[a-z]\d+[a-z]/.test(p)&&letras.length>=5)return true;
  if(/[bcdfghjklmnpqrstvwxz]{5,}/.test(letras))return true;
  var voc=(letras.match(/[aeiouy]/g)||[]).length;
  return letras.length>=7&&voc/letras.length<0.2;
};

/* Mira la dirección de correo o el teléfono de quien lo manda */
var mirarRemitente=function(remitente,t,anotar){
  var r=normal(remitente).trim();
  var res={dominio:''};
  if(!r)return res;
  /* Es un teléfono (o un número corto de los que mandan SMS) */
  if(r.indexOf('@')<0&&/^[\d\s+().-]+$/.test(r)&&r.replace(/\D/g,'').length>=4){
    var d=r.replace(/[^\d+]/g,'');
    var extranjero=d.charAt(0)==='+'||d.indexOf('00')===0;
    var n=d.replace(/\D/g,'').replace(/^00/,'');
    if(extranjero){
      if(n.indexOf('34')!==0){anotar(2,'Es un número del extranjero.');return res}
      n=n.slice(2);
    }else if(n.length===11&&n.indexOf('34')===0)n=n.slice(2);
    if(n.length<=6){
      if(/^(25|27|28|35|37|79|99)/.test(n))anotar(2,'Es un número corto de SMS de pago: contestar le puede costar dinero.');
      else anotar(1,'Es un número corto, de los que usan empresas y publicidad. No conteste ni pulse enlaces.');
    }else if(n.length!==9){
      anotar(2,'Ese número no es un teléfono español normal: tiene '+n.length+' cifras y deberían ser 9.');
    }else if(!/^[6789]/.test(n)){
      anotar(2,'Ese número no existe en España: los teléfonos empiezan por 6, 7, 8 o 9.');
    }else if(/^(80[3-7]|905|118)/.test(n)){
      anotar(2,'Es un número de pago: llamar le puede costar mucho dinero.');
    }else if(/^(901|902|70)/.test(n)){
      anotar(1,'Es un número de coste: llamar no es gratis.');
    }
    return res;
  }
  /* Es un correo */
  var m=r.match(/^([^@\s]+)@([^@\s]+)$/);
  if(!m){anotar(2,'La dirección de quien lo manda está incompleta o es rara.');return res}
  var usuario=m[1],dominio=m[2];
  res.dominio=dominio;
  if(!/^[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(dominio)){anotar(2,'La dirección de correo no es válida: le falta el final (.com, .es…).');res.dominio='';return res}
  var nombreDominio=dominio.split('.').slice(0,-1).join('.');
  var personal=CORREO_PERSONAL.test('@'+dominio);
  var trozos=nombreDominio.split(/[.-]/);
  if(!personal&&trozos.some(function(x){return /[a-z]\d[a-z]/.test(x)}))anotar(2,'La dirección cambia letras por números (como «amaz0n» en vez de «amazon»).');
  else if(alAzar(usuario)||(!personal&&trozos.some(alAzar)))anotar(2,'La dirección parece escrita al azar.');
  if(!personal&&/\d/.test(nombreDominio)&&/-/.test(nombreDominio))anotar(1,'La dirección mezcla guiones y números, algo típico de los engaños.');
  var empresa=null;
  EMPRESAS.forEach(function(e){if(!empresa&&new RegExp('\\b'+e[0]+'\\b').test(t))empresa=e});
  if(empresa){
    if(personal)anotar(3,'Dice ser '+empresa[0]+', pero escribe desde un correo personal. Las empresas no hacen eso.');
    else if(nombreDominio.indexOf(empresa[1])>=0&&/[-\d]/.test(nombreDominio.replace(empresa[1],'')))anotar(3,'La dirección imita a '+empresa[0]+', pero con palabras o números añadidos.');
    else if(nombreDominio.indexOf(empresa[1])<0)anotar(2,'Dice ser '+empresa[0]+', pero la dirección no es la suya.');
  }else if(personal){
    anotar(1,'Viene de un correo personal (Gmail, Hotmail…). Si no conoce a esa persona, desconfíe.');
  }
  return res;
};

/* Revisa el mensaje. Devuelve el color (rojo, amarillo, verde), los motivos y el dominio para comprobarlo en internet. */
var analizar=function(texto,remitente,dominioEnInternet){
  var t=normal(texto).replace(/\s+/g,' ');
  var puntos=0,muyGrave=false,motivos=[];
  var anotar=function(p,msg){if(motivos.indexOf(msg)>=0)return;puntos+=p;if(p>=3)muyGrave=true;motivos.push({p:p,t:msg})};
  var familia=FAMILIA.test(t),dinero=DINERO.test(t);

  if(familia&&dinero)anotar(3,'Dice ser de la familia y pide dinero. Es el engaño más típico.');
  if(CLAVES.test(t))anotar(3,'Pide claves, códigos o datos de la tarjeta. Nadie de verdad los pide así.');
  if(NUMERO_NUEVO.test(t))anotar(3,'Dice que tiene un número nuevo. Llame al número de siempre de esa persona.');
  if(SECRETO.test(t))anotar(3,'Le pide que no se lo cuente a nadie.');
  if(CONTROL_REMOTO.test(t))anotar(3,'Le pide instalar un programa para manejar su móvil desde lejos.');
  if(dinero&&!(familia))anotar(2,'Le pide dinero o un pago.');
  if(PRISA.test(t))anotar(2,'Le mete prisa o le asusta.');
  if(ENLACE_RARO.test(t))anotar(2,'Trae un enlace raro o acortado, que esconde a dónde lleva.');
  else if(ENLACE.test(t))anotar(1,'Trae un enlace para pulsar.');
  if(PREMIO.test(t))anotar(2,'Promete un premio, un regalo o una devolución.');
  if(INVERSION.test(t))anotar(2,'Habla de invertir o ganar dinero fácil.');
  if(INSTALAR.test(t)&&!CONTROL_REMOTO.test(t))anotar(2,'Le pide descargar o instalar algo.');
  if(ESPECIAL.test(t.replace(/[^\d ]/g,' ')))anotar(2,'Le pide llamar a un número de pago.');

  var rem=mirarRemitente(remitente,t,anotar);
  if(dominioEnInternet==='no-existe')anotar(2,'Esa dirección de correo no existe en internet.');
  if(dominioEnInternet==='sin-correo')anotar(2,'Esa dirección no puede recibir correos: es falsa.');
  return {
    color: muyGrave||puntos>=4?'rojo':puntos>=1?'amarillo':'verde',
    motivos: motivos.sort(function(a,b){return b.p-a.p}).map(function(m){return m.t}),
    dominio: rem.dominio
  };
};

/* Pregunta a internet (servicio gratuito de Google) si el dominio existe y puede recibir correo.
   Solo se envía lo que va detrás de la @, nunca el mensaje. Devuelve 'no-existe', 'sin-correo', 'ok' o 'no-se'. */
var comprobarDominio=function(dominio){
  if(!dominio||typeof fetch!=='function')return Promise.resolve('no-se');
  var conTiempo=function(url){
    return Promise.race([
      fetch(url,{headers:{accept:'application/dns-json'}}).then(function(r){return r.json()}),
      new Promise(function(_,no){setTimeout(function(){no(new Error('tiempo'))},5000)})
    ]);
  };
  return conTiempo('https://dns.google/resolve?type=MX&name='+encodeURIComponent(dominio)).then(function(j){
    if(j.Status===3)return 'no-existe';
    if(j.Status!==0)return 'no-se';
    if(j.Answer&&j.Answer.some(function(a){return a.type===15}))return 'ok';
    return conTiempo('https://dns.google/resolve?type=A&name='+encodeURIComponent(dominio)).then(function(k){
      return k.Answer&&k.Answer.length?'ok':'sin-correo';
    });
  }).catch(function(){return 'no-se'});
};

var api={analizar:analizar,comprobarDominio:comprobarDominio,alAzar:alAzar};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else raiz.RinconEngano=api;
})(this);
