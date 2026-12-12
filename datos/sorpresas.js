/* El Rincón — contenido para dar vida al inicio: sorpresa del día, santos y fiestas.
   Todo es fijo: no hace falta tocarlo durante el año. */
window.RINCON=window.RINCON||{};
/* Adivinanzas: [pregunta, solución] */
RINCON.adivinanzas=[
  ['Blanco por dentro, verde por fuera. Si quiere que se lo diga, espera.','La pera 🍐'],
  ['Oro parece, plata no es. El que no lo adivine, bien tonto es.','El plátano 🍌'],
  ['Tengo agujas y no sé coser, tengo números y no sé leer.','El reloj ⏰'],
  ['Agua pasa por mi casa, cate de mi corazón.','El aguacate 🥑'],
  ['Redondo, redondo, barril sin fondo.','El anillo 💍'],
  ['Lana sube, lana baja.','La navaja'],
  ['Tiene dientes y no come, tiene cabeza y no es hombre.','El ajo 🧄'],
  ['Cien amigos tengo, todos en una tabla; si yo no los toco, no me dicen nada.','El piano 🎹'],
  ['Vuela sin alas, silba sin boca, empuja sin manos y no se le ve.','El viento 🌬️'],
  ['Sube llena y baja vacía; si no se da prisa, la sopa se enfría.','La cuchara 🥄'],
  ['En el campo me crié, atado con verdes lazos; aquel que llora por mí me está partiendo en pedazos.','La cebolla 🧅'],
  ['Mi madre es tartamuda, mi padre es buen cantor; tengo blanco mi vestido y amarillo el corazón.','El huevo 🥚'],
  ['Tiene ojos y no ve, tiene agua y no la bebe, tiene carne y no la come, tiene barba y no es hombre.','El coco 🥥'],
  ['Dos pinzas tengo, hacia atrás camino; de mar o de río, en el agua vivo.','El cangrejo 🦀'],
  ['¿Qué cosa es, que cuanto más le quitas, más grande es?','El agujero 🕳️'],
  ['Salgo de la sala, entro en la cocina, meneando la cola como una gallina.','La escoba 🧹'],
  ['Tengo hojas y no soy árbol, tengo lomo y no soy caballo.','El libro 📖'],
  ['Largo, largo como un camino, y cabe en un cestillo.','El hilo 🧵'],
  ['Todos me pisan a mí, pero yo no piso a nadie; todos preguntan por mí, yo no pregunto por nadie.','La calle'],
  ['Tiene cuello y no cabeza, tiene brazos y no tiene manos.','La camisa 👔'],
  ['Te lo digo y no me entiendes, te lo repito y no me comprendes.','La tela'],
  ['Soy un palito muy derechito y encima de la frente tengo un mosquito.','La letra i'],
  ['Una vieja larga y seca, que le corre la manteca.','La vela 🕯️'],
  ['Una cajita chiquitita, llena de soldaditos con la cabeza colorada.','Las cerillas'],
  ['Mientras más grande es, menos se ve.','La oscuridad 🌑'],
  ['Una señorita muy aseñorada, siempre va en coche y siempre está mojada.','La lengua 👅'],
  ['Verde fue mi nacimiento, colorado mi vivir, y negra se va poniendo cuando me voy a morir.','La cereza 🍒'],
  ['Tengo cuatro patas y no ando, tengo cabecera y no pienso.','La cama 🛏️']
];
/* Chistes blancos: [pregunta, remate] */
RINCON.chistes=[
  ['¿Qué le dice un jardinero a otro?','¡Disfrutemos mientras podamos! 🌳'],
  ['¿Qué le dice una iguana a su hermana gemela?','¡Somos iguanitas! 🦎'],
  ['¿Por qué está triste el libro de matemáticas?','Porque tiene muchos problemas. 📕'],
  ['¿Qué hace una abeja en el gimnasio?','¡Zumba! 🐝'],
  ['¿Cuál es el colmo de un jardinero?','Que su novia se llame Rosa y le deje plantado. 🌹'],
  ['¿Cuál es el colmo de un electricista?','Que su mujer se llame Luz y sus hijos le sigan la corriente. 💡'],
  ['¿Qué le dijo el uno al diez?','Para ser como yo, tienes que ser sincero.'],
  ['¿Por qué las focas miran siempre hacia arriba?','¡Porque ahí están los focos! 🦭'],
  ['¿Qué le dice una pared a otra?','Nos vemos en la esquina.'],
  ['¿Cómo se dice pañuelo en japonés?','Saka-moko. 🤧'],
  ['¿Qué le dijo la cuchara a la gelatina?','¡No tiembles, cobarde! 🥄'],
  ['¿Qué le dice un pez a otro pez?','Nada. 🐟'],
  ['¿Qué le dice el café al azúcar?','Sin ti, mi vida es amarga. ☕'],
  ['¿Qué le dijo el semáforo al coche?','No me mires, que me estoy cambiando. 🚦'],
  ['—Mamá, mamá, en el colegio me llaman despistado.','—Niño, tú vives en la casa de enfrente. 🏠'],
  ['¿Cuál es el animal más antiguo?','La cebra, porque está en blanco y negro. 🦓'],
  ['¿Qué le dice un techo a otro?','Techo de menos. 🏠'],
  ['¿Qué hace un perro con un taladro?','¡Taladrando! 🐶'],
  ['¿Qué le dijo una impresora a otra?','¿Esa hoja es tuya o es impresión mía? 🖨️'],
  ['—Camarero, este filete tiene muchos nervios.','—Normal, es la primera vez que se lo comen. 🥩'],
  ['¿Por qué los pájaros vuelan hacia el sur en invierno?','Porque andando tardarían mucho. 🐦'],
  ['¿Qué le dijo un árbol a otro?','Nos han dejado plantados. 🌲'],
  ['¿Cuál es el café más peligroso del mundo?','El ex-preso. ☕'],
  ['¿Qué le dice una uva verde a una morada?','¡Respira, respira! 🍇'],
  ['¿Cuál es el colmo de un astronauta?','Quedarse sin espacio. 🚀'],
  ['¿Qué le dice un tomate a otro en la nevera?','¡Qué frío hace aquí! ¡Si hablas, te parto! 🍅']
];
/* Santos muy conocidos (día-mes). n: nombres que celebran ese día (en minúsculas y sin tildes) */
RINCON.santos={
  '17-1':{t:'San Antón',n:['anton']},'20-1':{t:'San Sebastián',n:['sebastian']},
  '2-2':{t:'la Candelaria',n:['candelaria','candela']},'3-2':{t:'San Blas',n:['blas']},'5-2':{t:'Santa Águeda',n:['agueda']},
  '19-3':{t:'San José',n:['jose','pepe','josefa','pepa','josefina']},
  '23-4':{t:'San Jorge',n:['jorge']},'25-4':{t:'San Marcos',n:['marcos']},
  '15-5':{t:'San Isidro',n:['isidro','isidra']},'30-5':{t:'San Fernando',n:['fernando','fernanda']},
  '13-6':{t:'San Antonio',n:['antonio','antonia','tono','tonia']},'24-6':{t:'San Juan',n:['juan','juana','juanito']},'29-6':{t:'San Pedro y San Pablo',n:['pedro','pablo','paula']},
  '7-7':{t:'San Fermín',n:['fermin','fermina']},'16-7':{t:'la Virgen del Carmen',n:['carmen','carmela','carmelo','maricarmen']},'22-7':{t:'Santa María Magdalena',n:['magdalena','malena']},
  '25-7':{t:'Santiago',n:['santiago','jaime','yago']},'26-7':{t:'San Joaquín y Santa Ana',n:['ana','joaquin','joaquina','anita']},'31-7':{t:'San Ignacio',n:['ignacio','nacho']},
  '10-8':{t:'San Lorenzo',n:['lorenzo']},'15-8':{t:'la Asunción de la Virgen',n:['asuncion','asun']},'16-8':{t:'San Roque',n:['roque']},
  '29-9':{t:'San Miguel',n:['miguel','micaela']},'4-10':{t:'San Francisco',n:['francisco','paco','francisca','paca','curro']},
  '12-10':{t:'la Virgen del Pilar',n:['pilar','pili']},'15-10':{t:'Santa Teresa',n:['teresa','tere']},
  '11-11':{t:'San Martín',n:['martin','martina']},'22-11':{t:'Santa Cecilia',n:['cecilia']},'30-11':{t:'San Andrés',n:['andres']},
  '3-12':{t:'San Francisco Javier',n:['javier','javiera']},'4-12':{t:'Santa Bárbara',n:['barbara']},'6-12':{t:'San Nicolás',n:['nicolas']},
  '8-12':{t:'la Inmaculada',n:['inmaculada','concepcion','concha','inma','conchi']},'13-12':{t:'Santa Lucía',n:['lucia']},
  '26-12':{t:'San Esteban',n:['esteban']},'31-12':{t:'San Silvestre',n:['silvestre']}
};
/* Días especiales (día-mes): lo que se dice ese día */
RINCON.fiestas={
  '1-1':'🎉 ¡Feliz Año Nuevo!','5-1':'👑 Esta noche llegan los Reyes Magos.','6-1':'👑 ¡Feliz día de Reyes!',
  '14-2':'❤️ Hoy es San Valentín.','19-3':'👨 Hoy es el Día del Padre.',
  '1-5':'🌼 Hoy es el Día del Trabajo. ¡Buen día de descanso!','24-6':'🔥 Hoy es San Juan, la noche más corta del año.',
  '26-7':'👵👴 ¡Hoy es el Día de los Abuelos! Felicidades.','15-8':'☀️ Hoy es la Virgen de agosto, día de fiesta.',
  '12-10':'🇪🇸 Hoy es la Fiesta Nacional y la Virgen del Pilar.','1-11':'🕯️ Hoy es Todos los Santos.',
  '6-12':'📜 Hoy es el Día de la Constitución.','8-12':'⭐ Hoy es la Inmaculada, día de fiesta.',
  '22-12':'🍀 ¡Hoy es el sorteo de la Lotería de Navidad!','24-12':'🎄 ¡Feliz Nochebuena!','25-12':'🎄 ¡Feliz Navidad!',
  '28-12':'😄 Hoy es el Día de los Santos Inocentes. ¡Cuidado con las bromas!','31-12':'🍇 ¡Feliz Nochevieja! Prepare las uvas.'
};
