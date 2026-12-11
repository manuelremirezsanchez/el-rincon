# El Rincón — contexto del proyecto para Claude

## Quién soy y cómo trabajamos
- Soy Manuel. **No sé programar**: tú escribes todo el código y yo lo pruebo.
- Háblame en español, sencillo y sin tecnicismos. Si hay que decidir algo, explícame las opciones y recomiéndame una.
- Quiero aprender cómo funciona una web y la IA por el camino: cuando hagas algo importante, explícamelo en dos frases.
- No busco ganar dinero: quiero ayudar a personas mayores y aprender. Coste: 0 € (todo gratis).
- Uso limitado de Claude: trabaja por bloques pequeños y terminados.

## Qué es la app
Web para personas mayores (publicada en GitHub Pages: https://manuelremirezsanchez.github.io/el-rincon/).
Ahora tiene: comprobador de mensajes y teléfonos sospechosos (semáforo, con reglas, sin IA), lecciones antiestafa, periódico con reto diario y racha, red social de ejemplo con avisos antiestafa, recuerdos, guías del móvil y botón «Pregúntale a tu nieto» (abre WhatsApp con la persona de confianza). Todo se guarda solo en el dispositivo (localStorage). Noticias y publicaciones son de ejemplo.

## Estructura
- index.html: todas las pantallas (se navega con #inicio, #fiar, #fiar-tel, #aprende, #periodico, #gente, #recuerdos, #movil).
- css/estilos.css, js/app.js.
- datos/*.js: contenido editable (lecciones, retos, guías, preguntas de recuerdos, ejemplos). Se cargan como scripts (window.RINCON) para que funcione también abriendo el archivo sin servidor.
- docs/plan.md: plan por bloques.

## LO MÁS IMPORTANTE: primera prueba real (11/12/2026)
Le di el móvil (el mío) con la web a mi abuelo:
- Se quedó mirando sin entender y no supo hacer nada.
- Dijo: «para entender eso hay que sacarse un curso».
- Usa el móvil para mensajes, llamadas y jugar a la brisca.
Conclusión: hay demasiadas cosas a la vez y le pide aprender algo nuevo. La ayuda tiene que ir dentro de lo que ya hacen.

## Principios de diseño (obligatorios)
1. Menos texto y más sencillo: frases muy cortas, una idea por pantalla, iconos grandes, voz que lee.
2. Adaptada a todo tipo de móviles y pantallas (móviles pequeños y antiguos, grandes, tablets, ordenador). Nada se corta, nada obliga a hacer zoom, botones grandes.
3. Cada abuelo entra por lo que ya le gusta (no a todos les gusta la brisca).
4. No hace falta «aprender» la app: tiene que entenderse sin explicaciones.
5. Seguridad: nunca pedir datos bancarios; el comprobador orienta, no garantiza, y siempre anima a preguntar a la persona de confianza.

## Versión 2 (lo siguiente)
- Pantalla de inicio con 3 botones enormes y casi sin texto: [Su juego favorito] · «¿Es un engaño?» · «Llamar a [persona de confianza]». El resto, escondido o fuera por ahora.
- Configuración la primera vez, hecha con un familiar: elegir juegos favoritos y persona de confianza.
- Juegos clásicos que conocen (empezar por 2-3: brisca, parchís o dominó, sopa de letras, refranes, bingo…). Cartas/fichas grandes y diseño propio.
- Entre partidas, una pregunta rápida: un mensaje falso real y «¿Esto es un engaño? Sí / No».
- «¿Es un engaño?» en un solo paso, respuesta en grande con semáforo y botón de llamar.
- Antes de programar, proponme el diseño y espera a que lo apruebe.

## Pruebas con mayores
Después de cada cambio importante, la pruebo con mi abuelo u otro mayor: en SU móvil, sin explicarle nada, observando qué pulsa. Preguntarle también si alguna vez le han intentado engañar.

## Más adelante (no ahora)
Red social real (mejor con grupos reales: hogar del jubilado, barrio), servidor (Supabase), IA en el comprobador (necesita función de servidor para guardar la clave), app instalable (PWA), privacidad y aviso legal.
