/* Contenido de «Contar mi vida» y de la radio. Se puede ampliar sin tocar el programa. */
window.RINCON = window.RINCON || {};

/* Una pregunta cada día (se repiten al acabar la lista) */
RINCON.preguntasVida = [
 '¿Cómo era la casa donde nació?','¿Cómo se llamaban sus padres y a qué se dedicaban?','¿A qué jugaba de pequeño en la calle?',
 '¿Cómo era su escuela? ¿Se acuerda de algún maestro?','¿Cuál fue su primer trabajo y cuánto ganaba?','¿Cómo conoció a su pareja?',
 '¿Cómo fue el día de su boda?','¿Qué canción le recuerda a su juventud?','¿Cuál era la comida que mejor hacía su madre?',
 '¿Qué hacía los domingos cuando era joven?','¿Cuáles eran las fiestas de su pueblo y cómo se celebraban?','¿Cuál fue el viaje más bonito que ha hecho?',
 '¿Qué recuerda del día que nacieron sus hijos?','¿Cuál es la travesura más gorda que hizo de pequeño?','¿Quién era su mejor amigo de la infancia?',
 '¿Qué película vio en el cine que no ha olvidado?','¿Cuándo vio la televisión por primera vez?','¿Cómo era un día normal en su casa cuando era niño?',
 '¿Hizo la mili? ¿Dónde? ¿Qué recuerda?','¿Qué oficio le habría gustado tener?','¿Qué consejo le daría a sus nietos?',
 '¿De qué está más orgulloso en la vida?','¿Cuál es el mejor regalo que le han hecho?','¿Qué cosas han cambiado más desde que era joven?',
 '¿Cómo eran las Navidades en su casa?','¿Qué hacían en verano?','¿Tenía algún apodo? ¿Por qué?',
 '¿Cuál fue su primer coche, moto o bicicleta?','¿Qué recuerdos tiene de sus abuelos?','¿Qué receta le gustaría que su familia no olvidara?',
 '¿Cuál ha sido el día más feliz de su vida?','¿Qué le hacía reír de pequeño?','¿Cómo se ganaba la vida su familia?',
 '¿Qué baile o canción bailaba en las verbenas?','¿Cuál es el lugar del mundo donde más a gusto ha estado?','¿Qué animal ha tenido en casa?',
 '¿Qué le gustaría que sus nietos supieran de usted?','¿Qué noticia de su vida recuerda haber escuchado en la radio?','¿Cómo celebraba los cumpleaños?',
 '¿Qué refrán dice más a menudo y por qué?','¿Cuál fue su primer sueldo y en qué se lo gastó?','¿Qué le diría a usted mismo con 20 años?'
];

/* Emisoras de radio (solo cadenas nacionales: las locales dan a la hora de comer las noticias de su ciudad).
   «urls» son direcciones oficiales candidatas. Cada mañana el robot las escucha, junto con las del listado
   público, y guarda en datos/radios.json solo las que suenan y no son de una ciudad. La web prueba primero
   esas comprobadas y, si no hay, estas. «buscar» es el nombre exacto con el que se busca en el listado. */
RINCON.radios = [
 {id:'rne',    t:'Radio Nacional', buscar:'Radio Nacional|RNE Radio Nacional|RNE',  c:'#c8102e', ico:'📻', urls:['https://dispatcher.rndfnk.com/crtve/rne1/main/mp3/high','https://crtve-rne1.cast.addradio.de/crtve/rne1/main/mp3/high']},
 {id:'ser',    t:'Cadena SER',     buscar:'Cadena SER',            c:'#1e3a8a', ico:'🎙️', urls:['https://playerservices.streamtheworld.com/api/livestream-redirect/CADENASER.mp3','https://playerservices.streamtheworld.com/api/livestream-redirect/CADENASERAAC.aac','https://playerservices.streamtheworld.com/api/livestream-redirect/CADENASER_SC']},
 {id:'cope',   t:'COPE',           buscar:'COPE',                  c:'#0369a1', ico:'📡', urls:['https://net1-cope-rrcast.flumotion.com/cope/net1-low.mp3','https://flucast31-h-cloud.flumotion.com/cope/net1.mp3','https://flucast-b02-01.flumotion.com/cope/net1.mp3']},
 {id:'ondacero',t:'Onda Cero',     buscar:'Onda Cero',             c:'#ea580c', ico:'🔶', urls:['https://atres-live.ondacero.es/live/ondacero/audio/master.mp3','https://ondacero.live.atresmedia.com/ondacero.mp3']},
 {id:'dial',   t:'Cadena Dial',    buscar:'Cadena Dial',           c:'#be185d', ico:'🎶', urls:['https://playerservices.streamtheworld.com/api/livestream-redirect/CADENADIAL.mp3','https://playerservices.streamtheworld.com/api/livestream-redirect/CADENADIALAAC.aac','https://playerservices.streamtheworld.com/api/livestream-redirect/CADENADIAL_SC']},
 {id:'clasica',t:'Radio Clásica',  buscar:'Radio Clasica|RNE Radio Clasica', c:'#6b21a8', ico:'🎻', urls:['https://dispatcher.rndfnk.com/crtve/rnerc/main/mp3/high','https://crtve-rnecla.cast.addradio.de/crtve/rnecla/main/mp3/high']},
 {id:'cien',   t:'Cadena 100',     buscar:'Cadena 100',            c:'#15803d', ico:'💯', urls:['https://cadena100-cope-rrcast.flumotion.com/cope/cadena100.mp3','https://flucast31-h-cloud.flumotion.com/cope/cadena100.mp3','https://flucast-b02-01.flumotion.com/cope/cadena100.mp3']},
 {id:'marca',  t:'Radio Marca',    buscar:'Radio Marca',           c:'#b91c1c', ico:'⚽', urls:['https://playerservices.streamtheworld.com/api/livestream-redirect/RADIOMARCA_NACIONAL_SC','https://www.marca.com/radio/geoblock/getSrcApp.php?dial=Nacional&dist=radiomarcaweb']}
];
