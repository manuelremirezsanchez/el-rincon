/* Pruebas del comprobador. Se ejecutan con: node pruebas/comprobador.js
   Cada caso: [mensaje, quién lo manda, color esperado]. «no-verde» = amarillo o rojo. */
const E=require('../js/engano.js');
const P={personas:[{n:'Manuel',t:'600112233'}]};
const C=[
 // Falso familiar
 ['hola mama necesito 20 pavos','cwidbiebvgbw@wegbewifb9w','rojo'],
 ['hola mama necesito 20 pavos','','rojo'],
 ['Hola papá, se me ha caído el móvil al váter, este es mi número nuevo. Escríbeme por aquí','','rojo'],
 ['Abuela, ¿me prestas 50 euros? No se lo digas a mamá','','rojo'],
 ['Mamá no puedo hablar, tengo el micro roto, ¿puedes hacerme un bizum?','+34 611 222 333','rojo'],
 ['Hola mami, guarda este número que el otro lo he perdido','','rojo'],
 // Robo de WhatsApp y Bizum
 ['Hola, te he enviado un código de 6 cifras por error, ¿me lo puedes pasar?','','rojo'],
 ['Perdona, te he mandado un bizum por error, ¿me lo devuelves? Acepta la solicitud','','rojo'],
 // Banco
 ['BBVA: Hemos detectado un acceso no autorizado a su cuenta. Verifique su identidad en https://bbva-seguridad.com/acceso','BBVA','rojo'],
 ['Su cuenta del BBVA ha sido bloqueada. Verifique su identidad en el enlace','bbva.seguridad@gmail.com','rojo'],
 ['Santander: compra no reconocida de 499€. Si no ha sido usted llame al 912 345 678','','rojo'],
 ['CaixaBank: su tarjeta ha sido suspendida. Acceda: caixabank-clientes.top','','rojo'],
 ['Estimado cliente, su cuenta será desactivada en 24h','info@banco-online-es.com','rojo'],
 // Paquetes
 ['CORREOS: Su paquete está retenido por falta de pago de tasas (1,99 €). Abone hoy mismo: https://correos-entrega.top/pago','avisos@correos-envio24.com','rojo'],
 ['Su pedido no ha podido ser entregado. Confirme su dirección: http://bit.ly/3abc','','rojo'],
 ['DHL: su envío está en aduana pendiente de pago','','rojo'],
 // Organismos y suministros
 ['Hacienda: tiene un reembolso de 245,50 €. Pulse aquí http://bit.ly/3xYz','info@agenciatributaria-reembolso.com','rojo'],
 ['DGT: tiene una multa pendiente de pago. Evite el embargo','','rojo'],
 ['Seguridad Social: tiene una notificación pendiente, descargue el documento en segsocial-notifica.com','','rojo'],
 ['Iberdrola: mañana procederemos al corte de luz por impago. Pague aquí','','rojo'],
 // Técnico, chantaje, trabajo, inversión, premios
 ['Le llamamos de Microsoft, instale AnyDesk para arreglar su ordenador','','rojo'],
 ['Su ordenador tiene un virus. Llame al 900 123 456 de soporte técnico','','rojo'],
 ['He grabado con tu webcam lo que ves. Paga 500€ en bitcoin o lo publico','','rojo'],
 ['Oferta de trabajo desde casa: gana 300€ al día dando likes en YouTube','','rojo'],
 ['Invierte en bitcoin y duplica tu dinero desde casa','','rojo'],
 ['Rentabilidad garantizada del 5% al mes, sin riesgo','','rojo'],
 ['Enhorabuena, ha ganado un iPhone 15. Para recibirlo pague solo los gastos de envío','','rojo'],
 ['Enhorabuena, ha ganado un iPhone 15. Reclame su premio','','no-verde'],
 ['¿Eres tú en este vídeo? 😱 mira: https://vid-share.click/x','','rojo'],
 // Compraventa, alquiler, suscripciones
 ['Hola, te compro lo de Wallapop, te pago por adelantado y te lo recoge el transportista, rellena el formulario para cobrar','','rojo'],
 ['Alquilo piso precioso. Estoy en el extranjero, mándame la fianza y te mando las llaves','','rojo'],
 ['Netflix: no se ha podido procesar el pago de su suscripción. Actualice sus datos','','rojo'],
 ['Su pedido de Amazon necesita confirmar el pago','soporte@amaz0n-pedidos.xyz','rojo'],
 // Remitentes
 ['Hola, ¿me llamas?','+44 7700 900123','no-verde'],
 ['Llame urgente al 806 12 34 56','','rojo'],
 ['','905 123 456','no-verde'],
 ['Hola, soy Manuel','837587254254','no-verde'],
 ['hola','xkqzvbtr@hotmail.com','no-verde'],
 ['Te mando las fotos de la boda','maria.lopez@gmial.com','rojo'],
 ['Hola, ¿qué tal?','25522','no-verde'],
 ['Hola, ¿eres Carmen?','','no-verde'],
 ['Hola guapa, ¿cómo estás? Me han dado tu número','','no-verde'],
 ['Correos: su envío llegará mañana','612345678','no-verde'],
 ['GANA DINERO AHORA MISMO SIN SALIR DE CASA!!!','','rojo'],
 // Nuevos de 2026
 ['Le llamamos del departamento de seguridad de su banco. Para proteger su dinero debe pasarlo a una cuenta segura','','rojo'],
 ['Somos de la policía. Un agente pasará por su casa a recoger su tarjeta y sus joyas','','rojo'],
 ['Seguridad Social: actualice sus datos para recibir la subida de su pensión','','rojo'],
 ['Peaje pendiente de pago: evite recargos abonando 2,40 € en autopistas-pago.com','','rojo'],
 ['Su almacenamiento de iCloud está lleno. Amplíe aquí: icloud-espacio.top','','rojo'],
 ['Hola, soy militar americano en misión en Siria, me he enamorado de ti, necesito ayuda con los gastos de envío','','rojo'],
 ['Ha recibido una ayuda de 400 € del Gobierno. Solicítela antes de que se agote','','rojo'],
 ['Le hemos hecho una transferencia por error. Por favor, devuélvanosla','','rojo'],
 ['Solicite el bono social de la luz antes del viernes: bonosocial-ayuda.com','','no-verde'],
 // Mensajes normales: NO deben ser rojo
 ['Mi amor, ha llegado tu paquete, te espero para cenar','','verde'],
 ['Te espero en el aparcamiento del centro de salud','','verde'],
 ['Este mes nos suben la pensión, qué alegría','','verde'],
 ['Hola, ¿qué tal? Mañana nos vemos en el hogar del jubilado','','verde'],
 ['Hola mamá, llego a las 8 para cenar','','verde'],
 ['Abuelo, ¿vienes el domingo a comer? Te quiero','','verde'],
 ['Feliz cumpleaños, que pases un día precioso','','verde'],
 ['Su pedido de Amazon ha sido enviado','pedidos@amazon.es','verde'],
 ['Te mando las fotos de la boda','maria.lopez@gmail.com','amarillo'],
 ['Mira esta receta www.recetas.com','','amarillo'],
 ['Te espero en la puerta a las 5','600112233','verde'],
 ['Hola papá, ¿me dejas el coche el sábado?','','verde'],
 ['Correos: su envío llegará mañana entre las 9 y las 14h','Correos','verde'],
];
let mal=0;
for(const [t,r,esp] of C){
  const x=E.analizar(t,r,P);
  const ok=esp==='no-verde'?x.color!=='verde':x.color===esp;
  if(!ok){mal++;console.log('✘ ESPERABA',esp,'Y SALE',x.color,'|',t||'(solo remitente)','|',r,'\n    ',x.motivos.join(' / '),x.tipo?'['+x.tipo+']':'')}
}
console.log('Casos:',C.length,'· fallos:',mal);
process.exit(mal?1:0);
