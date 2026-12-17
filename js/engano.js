/* El Rincón — «Comprobar un mensaje»: reglas para revisar mensajes, correos y teléfonos.
   No usa inteligencia artificial: conoce los engaños más comunes en España y busca sus señales.
   Puntos de cada señal:
   - Muy grave (3): con una sola sale ROJO.
   - Grave (2): una sola, AMARILLO; dos o más, ROJO.
   - Leve (1): AMARILLO.
   - Dato (0): se explica, pero no suma.
   Sin señales sale VERDE, pero nunca decimos «está bien»: orienta, no garantiza.
   Para añadir palabras, se tocan las listas de abajo (sin tildes y en minúsculas). */
(function(raiz){
'use strict';

/* ---------- Ayudas ---------- */
var normal=function(s){return String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase()};
/* Deshace los trucos de cambiar letras por números: amaz0n → amazon, 5antander → santander */
var sinTrucos=function(s){return s.replace(/0/g,'o').replace(/1/g,'l').replace(/3/g,'e').replace(/4/g,'a').replace(/5/g,'s').replace(/7/g,'t').replace(/rn/g,'m').replace(/vv/g,'w')};
var distancia=function(a,b){
  var m=a.length,n=b.length,d=[],i,j;if(Math.abs(m-n)>2)return 9;
  for(i=0;i<=m;i++){d[i]=[i]}for(j=0;j<=n;j++)d[0][j]=j;
  for(i=1;i<=m;i++)for(j=1;j<=n;j++){
    d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
    if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);
  }
  return d[m][n];
};
var DOBLE=/\.(gob|com|org|net|edu|co|nom)\.[a-z]{2}$/;
var raizDominio=function(host){var p=host.split('.');return DOBLE.test(host)?p.slice(-3).join('.'):p.slice(-2).join('.')};
var nombreDe=function(dom){return dom.split('.')[0]};
var ESPECIALES={caixabank:'CaixaBank','la caixa':'La Caixa',paypal:'PayPal',whatsapp:'WhatsApp',icloud:'iCloud',totalenergies:'TotalEnergies',ing:'ING','ing direct':'ING'};
var bonito=function(w){if(ESPECIALES[w])return ESPECIALES[w];if(w.length<=4&&w.indexOf(' ')<0)return w.toUpperCase();return w.split(' ').map(function(x){return x.charAt(0).toUpperCase()+x.slice(1)}).join(' ')};

/* ---------- Empresas y organismos que más se suplantan ----------
   [palabras con las que se nombran en el mensaje, clave de su nombre, dominios oficiales, tipo] */
var EMPRESAS=[
  [['correos'],'correos',['correos.es','correos.com'],'paquete'],
  [['hacienda','agencia tributaria','aeat'],'agenciatributaria',['agenciatributaria.gob.es','agenciatributaria.es'],'organismo'],
  [['seguridad social'],'segsocial',['seg-social.es','seg-social.gob.es'],'organismo'],
  [['dgt','trafico'],'dgt',['dgt.es','dgt.gob.es'],'organismo'],
  [['policia','policia nacional'],'policia',['policia.es'],'organismo'],
  [['guardia civil'],'guardiacivil',['guardiacivil.es'],'organismo'],
  [['bbva'],'bbva',['bbva.es','bbva.com'],'banco'],
  [['santander'],'santander',['bancosantander.es','santander.com','santander.es'],'banco'],
  [['caixabank','la caixa','caixa'],'caixa',['caixabank.es','caixabank.com','lacaixa.es'],'banco'],
  [['sabadell'],'sabadell',['bancsabadell.com','sabadell.com'],'banco'],
  [['ibercaja'],'ibercaja',['ibercaja.es'],'banco'],
  [['unicaja'],'unicaja',['unicajabanco.es','unicaja.es'],'banco'],
  [['kutxabank','kutxa'],'kutxa',['kutxabank.es'],'banco'],
  [['abanca'],'abanca',['abanca.com','abanca.es'],'banco'],
  [['bankinter'],'bankinter',['bankinter.com','bankinter.es'],'banco'],
  [['ing direct','banco ing'],'ingdirect',['ing.es','ing.com'],'banco'],
  [['openbank'],'openbank',['openbank.es'],'banco'],
  [['cajamar'],'cajamar',['cajamar.es'],'banco'],
  [['caja rural','ruralvia'],'cajarural',['cajarural.com','ruralvia.com'],'banco'],
  [['evo banco'],'evobanco',['evobanco.com'],'banco'],
  [['amazon'],'amazon',['amazon.es','amazon.com','amazon.co.uk','amazon.de','amazon.fr'],'tienda'],
  [['netflix'],'netflix',['netflix.com'],'suscripcion'],
  [['paypal'],'paypal',['paypal.com','paypal.es'],'banco'],
  [['apple','icloud'],'apple',['apple.com','icloud.com'],'suscripcion'],
  [['microsoft','windows','outlook'],'microsoft',['microsoft.com','outlook.com','live.com','office.com'],'tecnico'],
  [['google','gmail'],'google',['google.com','google.es','gmail.com'],'suscripcion'],
  [['whatsapp'],'whatsapp',['whatsapp.com'],'whatsapp'],
  [['endesa'],'endesa',['endesa.com','endesa.es'],'suministro'],
  [['iberdrola'],'iberdrola',['iberdrola.es','iberdrola.com'],'suministro'],
  [['naturgy'],'naturgy',['naturgy.es','naturgy.com'],'suministro'],
  [['repsol'],'repsol',['repsol.es','repsol.com'],'suministro'],
  [['totalenergies'],'totalenergies',['totalenergies.es'],'suministro'],
  [['movistar','telefonica'],'movistar',['movistar.es','telefonica.es','telefonica.com'],'suministro'],
  [['vodafone'],'vodafone',['vodafone.es','vodafone.com'],'suministro'],
  [['orange'],'orange',['orange.es'],'suministro'],
  [['yoigo'],'yoigo',['yoigo.com'],'suministro'],
  [['seur'],'seur',['seur.com'],'paquete'],
  [['mrw'],'mrw',['mrw.es'],'paquete'],
  [['dhl'],'dhl',['dhl.es','dhl.com'],'paquete'],
  [['gls'],'gls',['gls-spain.es','gls-group.eu','gls-group.com'],'paquete'],
  [['ups'],'ups',['ups.com'],'paquete'],
  [['ctt'],'ctt',['cttexpress.com'],'paquete'],
  [['wallapop'],'wallapop',['wallapop.com'],'compraventa'],
  [['vinted'],'vinted',['vinted.es','vinted.com'],'compraventa'],
  [['milanuncios'],'milanuncios',['milanuncios.com'],'compraventa']
];
var CORREOS_PERSONALES=['gmail.com','googlemail.com','hotmail.com','hotmail.es','outlook.com','outlook.es','live.com','live.es','msn.com','yahoo.com','yahoo.es','ymail.com','icloud.com','me.com','aol.com','proton.me','protonmail.com','gmx.com','gmx.es','terra.es','telefonica.net','movistar.es'];

/* ---------- Palabras y frases ---------- */
var R=function(s){return new RegExp(s)};
var FAMILIA=R('\\b(mama|mami|papa|papi|abuel[oa]s?|abu|yay[oa]|hij[oa]|niet[oa]|soy tu (hij[oa]|niet[oa]|sobrin[oa]|herman[oa]|prim[oa]))\\b');
var DINERO=R(['\\b(bizum|transferencia|transfiere(me)?|ingresa(r|me)?|ingreso|euros?|pavos|pelas|pasta|dinero|tarjeta regalo|paysafecard|tarjeta de google play|tarjeta de itunes|recarga(r)?|abona(r)?|abone|tasas?|pago|pagos|pagar|pague|paga(me)?|cobro|cargo de|importe)\\b',
  '\\d+([.,]\\d+)?\\s?(€|eur\\b|euros?\\b|pavos\\b|pelas\\b)','€',
  '\\b(necesito|prestame|dejame|mandame|enviame|pasame|hazme)\\s+(un\\s+)?(\\d+|dinero|pasta|algo de dinero|un bizum|una transferencia)'].join('|'));
var CLAVES=R('\\b(contrasena|clave|claves|pin|cvv|cvc|codigo|codigos|numero de (la )?tarjeta|datos bancarios|datos de (la|su|tu) tarjeta|fecha de caducidad|iban|coordenadas|firma electronica|(verifica(r)?|verifique) (tu|su) (cuenta|identidad)|(confirma(r)?|confirme) (tus|sus) datos|(actualiza(r)?|actualice) (tus|sus) datos|foto de(l| su| tu) dni|usuario y contrasena)\\b');
var NUMERO_NUEVO=/(numero nuevo|nuevo numero|movil nuevo|nuevo movil|telefono nuevo|este es mi numero|se me ha (roto|caido|perdido|mojado|estropeado)|he perdido (el|mi) movil|guarda (este|mi) numero|escribeme (a|por) (este|aqui)|borra el (otro|antiguo))/;
var NO_PUEDE_HABLAR=/(no puedo (hablar|llamar|coger)|no me llames|solo (puedo )?por (mensaje|whatsapp)|el microfono no (me )?funciona)/;
var SECRETO=/(no se lo (digas|cuentes)|no lo (digas|cuentes|comentes)|no (le )?digas nada|entre tu y yo|confidencial|que no se entere|no cuelgue|no cuelgues|no hable con nadie)/;
var PRISA=/(urgente|urgencia|emergencia|inmediat|hoy mismo|ahora mismo|lo antes posible|cuanto antes|rapido|en las proximas|\b24 ?h|\b48 ?h|\b72 ?h|bloquead|suspendid|desactivad|cancelad|caduca|ultimo aviso|aviso final|de lo contrario|sancion|multa|embargo|denuncia|accidente|hospital|detenid|comisaria|plazo)/;
var PREMIO=/\b(premio|has ganado|ha ganado|ganador|ganadora|herencia|sorteo|loteria|reembolso|devolucion|regalo|gratis|cupon|seleccionad[oa]|enhorabuena|felicidades|tarjeta regalo)\b/;
var PAGAR_PARA_COBRAR=/(gastos de envio|para (recibir|cobrar|reclamar)|pague? (solo|unicamente)|coste de gestion|tasa de (gestion|liberacion|aduana))/;
var INVERSION=/\b(invierte|invertir|inversion|inversiones|cripto|criptomoneda|bitcoin|ethereum|trading|broker|rentabilidad|beneficios garantizados|gana(r)? dinero|ingresos? (extra|pasivos?)|libertad financiera)\b/;
var INVERSION_MILAGRO=/(rentabilidad garantizada|sin riesgo|duplica(r)? (tu|su) dinero|multiplica(r)? (tu|su) dinero|\d+ ?% (al|cada) (dia|mes|semana))/;
var TRABAJO=/((trabajo|empleo|ofertas?) (desde casa|online|a tiempo parcial)|gana(r)? \d+ ?(€|euros) (al|por) (dia|hora)|dar (me gusta|likes)|dar likes|valorar (productos|hoteles)|escribir resenas|reclutador|recursos humanos de)/;
var CONTROL_REMOTO=/\b(anydesk|teamviewer|quicksupport|quick support|rustdesk|supremo|ultraviewer|apk)\b/;
var INSTALAR=/\b(descarga(r|te)?|instala(r)?|actualiza(r)?) (esta |la |nuestra |una |el )?(app|aplicacion|programa|archivo)\b/;
var TECNICO=/(virus|infectad|hackead|soporte tecnico|servicio tecnico de (microsoft|windows|apple)|su (ordenador|equipo|movil) (tiene|esta))/;
var CODIGO_WHATSAPP=/((codigo|numero).{0,40}(por error|equivocacion|sin querer)|(reenvia|pasa|manda|dime|dimelo|envia)(me)? (el |ese |un )?codigo|codigo de (6|seis) (cifras|digitos)|te (ha|habra) llegado un codigo)/;
var BIZUM_INVERSO=/((te|le) (he|hemos) (enviado|mandado|hecho|ingresado) (un |una )?(bizum|dinero|pago|transferencia) por error|por error.{0,30}(bizum|dinero|transferencia)|devuelve(me)?( el)? (bizum|dinero)|acepta(r)? (la )?(solicitud|peticion) de (bizum|pago|dinero))/;
var BANCO_ALARMA=/(acceso (no autorizado|sospechoso|inusual)|movimiento(s)? (sospechoso|inusual|no reconocido)|compra no reconocida|cargo no reconocido|(cuenta|tarjeta) (ha sido |sera |esta )?(bloquead|suspendid|limitad|desactivad)|nuevo dispositivo|inicio de sesion|operacion (sospechosa|pendiente))/;
var PAQUETE=/\b(paquete|envio|pedido|entrega|repartidor|aduana)\b/;
var PAQUETE_PROBLEMA=/(retenid|pendiente|no (se )?ha podido|no hemos podido|direccion (incompleta|incorrecta)|tasas?|aduana|reprogramar|confirme? (la |su )?direccion|intento de entrega|en espera)/;
var ORGANISMO=/\b(hacienda|agencia tributaria|aeat|dgt|trafico|seguridad social|policia|guardia civil|juzgado|tribunal|ayuntamiento|ministerio|gobierno|junta|imserso)\b/;
var ORGANISMO_PROBLEMA=/(multa|sancion|reembolso|devolucion|deuda|embargo|citacion|denuncia|expediente|notificacion pendiente|pendiente de pago|irregularidad|pension|ayuda de|subvencion|cheque|certificado digital)/;
var SUMINISTRO=/\b(luz|gas|agua|factura|electricidad|fibra|tarifa|endesa|iberdrola|naturgy|repsol|movistar|vodafone|orange|yoigo)\b/;
var SUMINISTRO_PROBLEMA=/(corte|cortar|impago|descuento|reembolso|devolucion|bajada|subida|tarifa (nueva|especial)|revision del contador|tecnico (ira|pasara)|bono social)/;
var SUSCRIPCION=/(almacenamiento|suscripcion|membresia|renovacion|renovad|prime|antivirus|norton|mcafee|cuota)/;
var SUSCRIPCION_PROBLEMA=/(pago (fallido|rechazado)|no (se )?ha podido (procesar|cobrar)|caducad|actualiz|expirad|cargo)/;
/* Nuevos de 2026: cuenta segura, recogida en casa, peajes y amor por internet */
var CUENTA_SEGURA=/(cuenta (segura|de seguridad|protegida)|proteger su dinero|(mover|pasar|traspasar)(lo)? (su dinero )?a (otra|una|esta) cuenta)/;
var RECOGER_CASA=/((agente|mensajero|tecnico|empleado|companero|policia).{0,40}(recoger|retirar).{0,40}(tarjeta|joyas|dinero|oro|efectivo))/;
var PEAJE=/\b(peaje|autopista|aparcamiento|zona azul)\b/;
var PEAJE_PROBLEMA=/(pendiente|recargo|impago|sancion|multa|abon)/;
var AMOR=/(me he enamorado|amor mio|carino mio|mi amor|te amo|alma gemela)/;
var AMOR_LEJOS=/(militar|soldado|mision|plataforma petrolifera|\bonu\b|en el extranjero|aduana|billete de avion|gastos de (envio|aduana|viaje))/;
var VIDEO=/((eres|sales|apareces) tu en (este|el|un) (video|foto)|mira (este|el) video|han (publicado|subido) (una )?(foto|video)|es este tu video)/;
var CHANTAJE=/((he|hemos) grabado|tengo (fotos|videos) (tuyas|tuyos|suyas|suyos)|tu (webcam|camara)|he hackeado|tengo acceso a tu|paga(r)? en bitcoin)/;
var COMPRAVENTA=/\b(wallapop|milanuncios|vinted|todocoleccion)\b/;
var COMPRAVENTA_PROBLEMA=/(pago (fuera|por adelantado)|enlace para (cobrar|recibir)|transportista|te lo envio con|formulario para (cobrar|recibir)|seguro de envio|por whatsapp)/;
var ALQUILER=/(alquiler|alquilo|piso|apartamento|habitacion)/;
var ALQUILER_PROBLEMA=/(fianza|reserva|senal|antes de (verlo|ver el piso)|estoy en el extranjero|te mando las llaves)/;
var DESCONOCIDO=/(numero equivocado|me han dado (tu|su) numero|nos conocimos|^(hola,? )?¿?eres (\w+)\?|^(hola,? )?¿?es usted (\w+)\?|perdona,? (quien|con quien)|hola,? (guapa|guapo|cielo|carino)\b)/;
var SALUDO_GENERICO=/(estimad[oa]s? (client|usuari|senor)|querid[oa] (client|usuari)|estimado\/a)/;
var LLAME_A=/(llam[ea]|contact[ea]|marqu?e)\s+(al|a este|al siguiente|a nuestro)/;
var ENLACE=/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+|\b[a-z0-9][a-z0-9-]*(\.[a-z0-9-]+)*\.(com|es|net|org|info|top|xyz|link|site|online|click|shop|icu|buzz|live|app|me|cc|ru|cn|eu|co|io|ly|gl|vip|tk|ml|ga|cf|gq|sbs|cfd|bond|lat|cyou|pw|ws|biz|store|support|help|digital|services|page|rest|fun|mobi|in)\b(\/[^\s<>"']*)?)/g;
var ACORTADOR=/^(bit\.ly|tinyurl\.com|is\.gd|t\.co|cutt\.ly|shorturl\.at|rebrand\.ly|ow\.ly|buff\.ly|goo\.gl|t\.ly|rb\.gy|tiny\.cc|s\.id|v\.gd|l\.ead\.me|qr\.co)$/;
var TLD_RARO=/\.(top|xyz|link|site|online|click|shop|icu|buzz|cc|ru|cn|vip|tk|ml|ga|cf|gq|sbs|cfd|bond|lat|cyou|pw|ws|rest|fun|support|help|services)$/;

/* Qué hacer según el tipo de engaño */
var TIPOS={
  familiar:  ['el timo del falso familiar','Llame a esa persona a su número de siempre antes de mandar nada.'],
  whatsapp:  ['un intento de robarle el WhatsApp','No dé nunca un código que le llegue por SMS. Nadie de verdad se lo pide.'],
  bizum:     ['el timo del Bizum por error','No acepte ninguna solicitud ni devuelva nada. Si de verdad hubo un error, lo arregla el banco.'],
  banco:     ['un falso aviso del banco','No pulse nada. Llame usted al número que viene detrás de su tarjeta.'],
  paquete:   ['un falso aviso de paquete','No pulse el enlace ni pague nada. Si espera un paquete, mírelo en la web oficial.'],
  organismo: ['un falso aviso de un organismo','Hacienda, la DGT o la Policía no piden pagos por SMS ni por WhatsApp.'],
  suministro:['un falso aviso de la luz, el gas o el teléfono','Llame usted al número de su factura antes de hacer nada.'],
  tecnico:   ['el timo del falso técnico','Cuelgue. Microsoft o Apple nunca llaman para arreglar su aparato.'],
  premio:    ['el timo del falso premio','Nadie regala nada por mensaje. Si le piden pagar para cobrar, es un engaño.'],
  inversion: ['el timo de la falsa inversión','Nadie garantiza ganar dinero. No invierta por mensajes ni por redes.'],
  trabajo:   ['una falsa oferta de trabajo','Los trabajos de verdad no llegan así ni piden pagar nada.'],
  video:     ['el timo del «¿sales tú en este vídeo?»','No pulse el enlace: sirve para robarle la cuenta.'],
  chantaje:  ['un chantaje falso','Es un mensaje que mandan a miles de personas. No pague ni conteste.'],
  compraventa:['un timo de compraventa','No salga de la aplicación ni pulse enlaces para cobrar.'],
  alquiler:  ['un timo de alquiler','Nunca pague una fianza sin ver el piso y conocer al dueño.'],
  suscripcion:['un falso aviso de pago de una suscripción','Entre usted en la aplicación oficial para mirarlo, nunca desde el enlace.'],
  tienda:    ['un falso aviso de una tienda','Entre usted en la aplicación oficial de la tienda para mirarlo.'],
  puerta:    ['el timo del falso agente que va a su casa','Nadie de la Policía ni del banco va a su casa a recoger tarjetas, joyas ni dinero. No abra y llame al 091.'],
  peaje:     ['un falso aviso de peaje o aparcamiento','No pulse el enlace. Los peajes y multas de verdad no se pagan desde un SMS.'],
  romance:   ['el timo del amor por internet','Si alguien a quien solo conoce por mensajes le pide dinero, es un engaño, por mucho cariño que diga.'],
  desconocido:['un desconocido que empieza a hablarle','Tenga cuidado: muchos engaños empiezan con un «hola» amable.']
};

/* ¿Una palabra parece escrita al azar? */
var alAzar=function(p){
  p=normal(p).replace(/[^a-z0-9]/g,'');
  if(p.length<5)return false;
  var letras=p.replace(/\d/g,'');
  if(/[a-z]\d+[a-z]/.test(p)&&letras.length>=5)return true;
  if(/[bcdfghjklmnpqrstvwxz]{5,}/.test(letras))return true;
  var voc=(letras.match(/[aeiouy]/g)||[]).length;
  return letras.length>=7&&voc/letras.length<0.2;
};

/* Busca qué empresa imita un dominio (aunque cambie letras por números) */
var empresaImitada=function(dominio){
  var rd=raizDominio(dominio);
  var limpio=sinTrucos(dominio.replace(/[.-]/g,''));
  var nombre=sinTrucos(nombreDe(rd).replace(/-/g,''));
  for(var i=0;i<EMPRESAS.length;i++){
    var e=EMPRESAS[i];
    if(e[2].indexOf(rd)>=0)return {empresa:e,oficial:true};
  }
  for(i=0;i<EMPRESAS.length;i++){
    e=EMPRESAS[i];
    if(e[1].length>=4&&limpio.indexOf(e[1])>=0)return {empresa:e,oficial:false};
    if(e[1].length>=5&&distancia(nombre,e[1])===1)return {empresa:e,oficial:false};
  }
  return null;
};

/* ---------- Análisis ---------- */
var analizar=function(texto,remitente,opciones){
  opciones=opciones||{};
  var original=String(texto||'');
  var t=normal(original).replace(/\s+/g,' ');
  var puntos=0,muyGrave=false,motivos=[],datos=[],tipos=[];
  var anotar=function(p,msg,tipo){
    if(tipo&&tipos.indexOf(tipo)<0)tipos.push(tipo);
    if(p===0){if(datos.indexOf(msg)<0)datos.push(msg);return}
    for(var i=0;i<motivos.length;i++)if(motivos[i].t===msg)return;
    puntos+=p;if(p>=3)muyGrave=true;motivos.push({p:p,t:msg});
  };
  var hay=function(re){re.lastIndex=0;return re.test(t)};

  /* Empresas que nombra el mensaje */
  var nombradas=EMPRESAS.filter(function(e){return e[0].some(function(w){return R('\\b'+w+'\\b').test(t)})});
  var hayBanco=nombradas.some(function(e){return e[3]==='banco'});
  var dinero=hay(DINERO),familia=hay(FAMILIA);

  /* --- Los engaños más típicos --- */
  if(familia&&(dinero||hay(NUMERO_NUEVO)||hay(NO_PUEDE_HABLAR)))anotar(3,'Dice ser de la familia y '+(dinero?'pide dinero':'tiene un número nuevo o no puede hablar')+'. Es el engaño más típico.','familiar');
  else if(hay(NUMERO_NUEVO))anotar(3,'Dice que tiene un número nuevo. Llame al número de siempre de esa persona.','familiar');
  if(hay(CODIGO_WHATSAPP))anotar(3,'Le pide un código que le ha llegado. Con él le roban el WhatsApp o la cuenta del banco.','whatsapp');
  else if(hay(CLAVES))anotar(3,'Pide claves, códigos o datos de la tarjeta. Nadie de verdad los pide así.',hayBanco?'banco':null);
  if(hay(BIZUM_INVERSO))anotar(3,'Dice que le mandó dinero por error y le pide devolverlo o aceptar algo.','bizum');
  if(hay(SECRETO))anotar(3,'Le pide que no se lo cuente a nadie.');
  if(hay(CONTROL_REMOTO))anotar(3,'Le pide instalar un programa para manejar su aparato desde lejos.','tecnico');
  else if(hay(TECNICO)&&(hay(LLAME_A)||hay(INSTALAR)))anotar(3,'Dice que su aparato tiene un virus y quiere que llame o instale algo.','tecnico');
  if(hay(CHANTAJE))anotar(3,'Le amenaza con fotos, vídeos o con su cuenta. Es un chantaje que mandan a miles de personas.','chantaje');
  if(hay(TRABAJO))anotar(3,'Ofrece un trabajo fácil desde casa. Es un engaño conocido.','trabajo');
  if(hay(INVERSION_MILAGRO))anotar(3,'Promete ganar dinero seguro. Eso no existe.','inversion');
  else if(hay(INVERSION))anotar(2,'Habla de invertir o de ganar dinero.','inversion');
  if(hay(PREMIO)&&hay(PAGAR_PARA_COBRAR))anotar(3,'Promete un premio, pero hay que pagar algo para cobrarlo.','premio');
  else if(hay(PREMIO))anotar(2,'Promete un premio, un regalo o una devolución.','premio');
  if(hay(VIDEO))anotar(2,'Le pregunta si sale en un vídeo o una foto.','video');
  if(hay(BANCO_ALARMA)&&(hayBanco||/\b(banco|cuenta|tarjeta)\b/.test(t)))anotar(2,'Avisa de un problema con su banco o su tarjeta.','banco');
  if(hay(PAQUETE)&&hay(PAQUETE_PROBLEMA))anotar(2,'Dice que hay un problema con un paquete.','paquete');
  if(hay(ORGANISMO)&&hay(ORGANISMO_PROBLEMA))anotar(2,'Dice venir de un organismo oficial y habla de multas, deudas o devoluciones.','organismo');
  if(hay(SUMINISTRO)&&hay(SUMINISTRO_PROBLEMA))anotar(2,'Habla de cortes, descuentos o devoluciones de la luz, el gas o el teléfono.','suministro');
  if(hay(SUSCRIPCION)&&hay(SUSCRIPCION_PROBLEMA))anotar(2,'Dice que ha fallado el pago de una suscripción.','suscripcion');
  if(hay(COMPRAVENTA)&&hay(COMPRAVENTA_PROBLEMA))anotar(2,'Le quiere sacar de la aplicación de compraventa o le manda enlaces para cobrar.','compraventa');
  if(hay(ALQUILER)&&hay(ALQUILER_PROBLEMA))anotar(3,'Pide dinero por un piso antes de verlo.','alquiler');
  if(hay(CUENTA_SEGURA))anotar(3,'Le pide pasar su dinero a otra cuenta «segura». Ningún banco hace eso.','banco');
  if(hay(RECOGER_CASA))anotar(3,'Dice que alguien irá a su casa a recoger su tarjeta, joyas o dinero.','puerta');
  if(hay(PEAJE)&&hay(PEAJE_PROBLEMA))anotar(2,'Dice que tiene un peaje o un aparcamiento sin pagar.','peaje');
  if(hay(AMOR)&&hay(AMOR_LEJOS))anotar(3,'Le habla de amor y a la vez de dinero o de viajes. Es un engaño muy conocido.','romance');
  if(hay(DESCONOCIDO))anotar(1,'Parece un desconocido que empieza a hablarle sin motivo.','desconocido');

  /* --- Señales generales --- */
  if(dinero&&!familia)anotar(2,'Le pide dinero o un pago.');
  if(hay(PRISA))anotar(2,'Le mete prisa o le asusta.');
  if(hay(INSTALAR)&&!hay(CONTROL_REMOTO))anotar(2,'Le pide descargar o instalar algo.');
  if(hay(SALUDO_GENERICO))anotar(1,'No le llama por su nombre («Estimado cliente»). Su banco sí sabe cómo se llama.');
  var letras=original.replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ]/g,'');
  if(letras.length>30&&letras.replace(/[^A-ZÁÉÍÓÚÑ]/g,'').length/letras.length>0.5)anotar(1,'Está casi todo en MAYÚSCULAS, como si gritara.');
  if(/[!¡]{3,}/.test(original))anotar(1,'Tiene muchos signos de exclamación para llamar la atención.');

  /* --- Enlaces --- */
  ENLACE.lastIndex=0;
  var enlaces=t.match(ENLACE)||[];
  enlaces.forEach(function(u){
    var host=u.replace(/^https?:\/\//,'').replace(/^www\./,'').split(/[\/?#:]/)[0].replace(/\.$/,'');
    if(host.indexOf('@')>=0)host=host.split('@').pop();
    if(u.indexOf('@')>=0&&/^https?:\/\//.test(u))anotar(2,'El enlace tiene una @ escondida para engañar.');
    if(/^xn--|\.xn--/.test(host))anotar(3,'El enlace usa letras raras que imitan a las normales.');
    if(/^\d+\.\d+\.\d+\.\d+$/.test(host)){anotar(2,'El enlace es una serie de números en vez de un nombre.');return}
    if(ACORTADOR.test(host)){anotar(2,'El enlace está acortado: esconde a dónde lleva.');return}
    var imita=empresaImitada(host);
    if(imita&&imita.oficial){anotar(0,'El enlace parece ser de la web oficial de '+bonito(imita.empresa[0][0])+'. Aun así, mejor entre usted en la aplicación.');return}
    if(imita)anotar(3,'El enlace imita la web de '+bonito(imita.empresa[0][0])+', pero no es la suya.',imita.empresa[3]);
    else if(nombradas.length)anotar(3,'Dice ser '+bonito(nombradas[0][0][0])+', pero el enlace lleva a otra web.',nombradas[0][3]);
    if(TLD_RARO.test(host))anotar(2,'El enlace termina de una forma rara, típica de los engaños.');
    if(host.split('.').length>=4||(host.match(/-/g)||[]).length>=2)anotar(1,'El enlace es largo y lioso, algo típico de los engaños.');
    if(/^http:\/\//.test(u))anotar(1,'El enlace no es seguro (empieza por http, sin la «s»).');
    anotar(1,'Trae un enlace para pulsar.');
  });

  /* --- Teléfonos dentro del mensaje --- */
  var tels=original.replace(/[().-]/g,' ').match(/(\+|00)?\d[\d ]{7,16}\d/g)||[];
  tels.forEach(function(x){
    var d=x.replace(/\s/g,''),ext=/^(\+|00)/.test(d),n=d.replace(/^(\+|00)/,'');
    if(ext&&n.indexOf('34')!==0){anotar(2,'Le pide llamar o escribir a un número del extranjero.');return}
    if(ext)n=n.slice(2);
    if(/^(80[3-7]|905|118)/.test(n))anotar(2,'Le pide llamar a un número de pago, que cuesta mucho dinero.');
    else if(nombradas.length&&hay(LLAME_A))anotar(1,'Le da un número para llamar. Mejor llame usted al número oficial que ya conoce.');
  });

  /* --- Quién lo manda --- */
  var rem=mirarRemitente(remitente,t,nombradas,anotar,opciones.personas||[]);
  if(opciones.dominio==='no-existe')anotar(2,'Esa dirección de correo no existe en internet.');
  if(opciones.dominio==='sin-correo')anotar(2,'Esa dirección no puede recibir correos: es falsa.');

  var color=muyGrave||puntos>=4?'rojo':puntos>=1?'amarillo':'verde';
  var tipo=null;
  if(color!=='verde')for(var i=0;i<tipos.length;i++){if(TIPOS[tipos[i]]){tipo=tipos[i];break}}
  return {
    color:color,
    tipo:tipo?TIPOS[tipo][0]:'',
    consejo:tipo?TIPOS[tipo][1]:'',
    motivos:motivos.sort(function(a,b){return b.p-a.p}).map(function(m){return m.t}),
    datos:datos,
    dominio:rem.dominio
  };
};

/* Mira la dirección de correo, el teléfono o el nombre de quien lo manda */
var mirarRemitente=function(remitente,t,nombradas,anotar,personas){
  var r=normal(remitente).trim();
  var res={dominio:''};
  if(!r)return res;

  /* Un teléfono */
  if(r.indexOf('@')<0&&/^[\d\s+().-]+$/.test(r)&&r.replace(/\D/g,'').length>=4){
    var d=r.replace(/[^\d+]/g,'');
    var extranjero=d.charAt(0)==='+'||d.indexOf('00')===0;
    var n=d.replace(/\D/g,'').replace(/^00/,'');
    if(extranjero){
      if(n.indexOf('34')!==0){anotar(2,'Es un número del extranjero.');return res}
      n=n.slice(2);
    }else if(n.length===11&&n.indexOf('34')===0)n=n.slice(2);
    var conocido=personas.filter(function(p){var q=String(p.t||'').replace(/\D/g,'').replace(/^(00)?34(?=\d{9}$)/,'');return q&&q===n})[0];
    if(conocido)anotar(0,'Es el número de '+conocido.n+' que tiene apuntado. Aun así, si le pide dinero, llámele para confirmarlo.');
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
    }else if(/^[67]/.test(n)&&nombradas.length&&!conocido){
      anotar(2,'Dice ser '+bonito(nombradas[0][0][0])+', pero escribe desde un móvil normal. Las empresas no hacen eso.',nombradas[0][3]);
    }
    return res;
  }

  /* Un nombre en vez de un número (así llegan muchos SMS: «BBVA», «Correos») */
  if(r.indexOf('@')<0){
    anotar(0,'El nombre que aparece como remitente de un SMS se puede falsificar. No se fíe solo de eso.');
    return res;
  }

  /* Un correo */
  var m=r.replace(/^.*</,'').replace(/>.*$/,'').match(/^([^@\s]+)@([^@\s]+)$/);
  if(!m){anotar(2,'La dirección de quien lo manda está incompleta o es rara.');return res}
  var usuario=m[1],dominio=m[2];
  if(!/^[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(dominio)){anotar(2,'La dirección de correo no es válida: le falta el final (.com, .es…).');return res}
  res.dominio=dominio;
  var personal=CORREOS_PERSONALES.indexOf(dominio)>=0;
  var raizD=raizDominio(dominio),nombreD=nombreDe(raizD);

  /* Imita a Gmail, Hotmail… con una letra cambiada */
  if(!personal){
    var parecido=CORREOS_PERSONALES.filter(function(c){return distancia(raizD,c)<=2&&raizD!==c&&nombreDe(c)!==nombreD})[0];
    if(parecido){anotar(3,'La dirección imita a '+parecido+', pero con letras cambiadas.');return res}
  }
  if(alAzar(usuario))anotar(2,'La dirección parece escrita al azar.');
  if(!personal){
    var imita=empresaImitada(dominio);
    if(/[a-z]\d[a-z]/.test(nombreD))anotar(2,'La dirección cambia letras por números (como «amaz0n» en vez de «amazon»).');
    else if(nombreD.split('-').some(alAzar))anotar(2,'La dirección parece escrita al azar.');
    if(/\d/.test(nombreD)&&/-/.test(nombreD))anotar(1,'La dirección mezcla guiones y números, algo típico de los engaños.');
    if(TLD_RARO.test(dominio))anotar(2,'La dirección termina de una forma rara, típica de los engaños.');
    if(imita&&!imita.oficial)anotar(3,'La dirección imita a '+bonito(imita.empresa[0][0])+', pero no es la suya.',imita.empresa[3]);
    else if(imita&&imita.oficial)anotar(0,'La dirección parece la oficial de '+bonito(imita.empresa[0][0])+'. Aun así, los engañadores a veces la falsifican.');
    else if(nombradas.length)anotar(2,'Dice ser '+bonito(nombradas[0][0][0])+', pero la dirección no es la suya.',nombradas[0][3]);
  }else{
    if(nombradas.length)anotar(3,'Dice ser '+bonito(nombradas[0][0][0])+', pero escribe desde un correo personal. Las empresas no hacen eso.',nombradas[0][3]);
    else anotar(1,'Viene de un correo personal (Gmail, Hotmail…). Si no conoce a esa persona, desconfíe.');
  }
  return res;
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
