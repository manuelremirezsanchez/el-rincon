# El Rincón — contexto del proyecto para Claude

## Quién soy y cómo trabajamos
- Soy Manuel. **No sé programar**: tú escribes todo el código y yo lo pruebo.
- Háblame en español, sencillo y sin tecnicismos. Si hay que decidir algo, explícame las opciones y recomiéndame una.
- Quiero aprender cómo funciona una web y la IA por el camino: cuando hagas algo importante, explícamelo en dos frases.
- No busco ganar dinero: quiero ayudar a personas mayores y aprender. Coste: 0 € (todo gratis).
- Uso limitado de Claude: trabaja por bloques pequeños y terminados.

## Qué es la app (rumbo decidido el 11/12/2026)
NO es una web de ciberseguridad: es **la web de inicio para mayores y personas que se manejan poco con la tecnología**. Sirve para jugar, llamar a la familia, aprender a usar el móvil y, además, protegerse de engaños. Nombre: **El Rincón**. Publicada en GitHub Pages (https://manuelremirezsanchez.github.io/el-rincon/), que sale de la rama `main`. Todo se guarda solo en el dispositivo (localStorage, claves `rincon.*`).

## Estructura
- index.html + css/rincon.css + js/rincon.js: **versión 2**. Cada pantalla es una función en `P` dentro de js/rincon.js; la dirección (#inicio, #llamar, #jugar, #mas, #familia, #bienvenida, #nombre, #gustos, #personas, #letra, #estilo, #apuntar, #engano, #resultado, #aprender, #aprender-movil, #aprender-test, #pregunta, #leccion, #bien, #todo, #cambiar-nombre/-gustos/-personas/-letra/-estilo) dice cuál se ve. index.html lleva los dibujos SVG propios (`#i-jugar`, `#i-llamar`, `#i-engano`, `#i-aprender`, `#i-noticias`, `#i-recuerdos`, `#i-rosa`, `#i-planta`).
- **5 estilos** (atributo `data-tema` en <html>, guardado en cfg.tema): A Cálido, **B Ilustrado (por defecto y si está solo)**, C Revista, D Postales, E Conversación con Rosa. Si está acompañado, el paso 5 de la primera vez deja elegir (miniaturas en img/temas/*.jpg). La cabecera y los botones del inicio cambian por estilo (`cabecera()` y `botonSeccion()`).
- js/engano.js: «Comprobar un mensaje». Reglas por tipo de engaño (falso familiar, código de WhatsApp, Bizum por error, banco, paquete, organismos, suministros, técnico, chantaje, trabajo, inversión, premio, vídeo, compraventa, alquiler, suscripción, desconocido), análisis de enlaces (acortadores, IP, punycode, TLD raros, imitación de 45 empresas comparando con sus dominios oficiales), teléfonos del mensaje y del remitente, correos que imitan a Gmail/Hotmail o a empresas, y consulta a dns.google de si el dominio existe (solo lo de detrás de la @). Puntos: muy grave 3 → rojo; grave 2 → amarillo, dos → rojo; leve 1; dato 0. Nunca dice «está bien». Devuelve color, tipo, consejo, motivos y datos. **Pruebas: `node pruebas/comprobador.js`** (hay que pasarlas siempre tras tocar las reglas).
- datos/camino.js: lecciones del camino de Aprender (niveles, pasos para Android/iPhone, «probar») y las 5 preguntas del test. Progreso en `rincon.aprender`, estrellas en `rincon.estrellas` (+3 por lección nueva), racha por días.
- antes.html + css/estilos.css + js/app.js: **versión 1**, guardada sin borrar. Noticias y Recuerdos aún abren antes.html#periodico y #recuerdos; antes.html#fiar redirige al comprobador nuevo. Ojo: la versión 1 habla de «tú».
- datos/*.js: contenido editable de la versión 1 (lecciones, retos, guías, preguntas de recuerdos, ejemplos), cargado como scripts (window.RINCON).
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

## Versión 2: decisiones tomadas con Manuel (11/12/2026)
- **Trato:** de usted, con cariño, como un vecino de toda la vida. Frases cortas. Nunca «configuración», «error» ni palabras técnicas.
- **Secciones:** Jugar, Llamar, ¿Es un engaño?, Aprender el móvil, Noticias, Recuerdos. Más adelante: el tiempo, recordatorios de pastillas/citas.
- **Inicio:** máximo 4 botones enormes que elige cada persona + «Más cosas» con el resto + enlace pequeño «Para la familia».
- **Para la familia (12/2026):** en el inicio, recuadro «🤝 ¿Le está ayudando un familiar? Que toque aquí…». Abre #familia: primero un aviso «Esta parte es para el familiar que le ayuda» (el abuelo puede volver), luego el «Panel para la familia» con cada ajuste por separado (#cambiar-*, vuelven al panel) y «Hacerlo todo paso a paso» (#todo). «Más cosas» lleva color en todos los estilos. El paso de personas se llama «Su gente de confianza» (no «¿A quién quiere llamar?», que sonaba a llamar ya). En el estilo B pone «Recomendado · El más fácil de entender para personas que no saben de móviles».
- **Primera vez:** «¿Está con alguien que le ayude?». Acompañado → 4 pasos (nombre, qué le gusta, a quién llamar, tamaño de letra). Solo → solo el tamaño de letra y valores por defecto; un familiar lo completa luego desde «Para la familia».
- **Llamar:** hasta 6 personas, botones grandes, llamada de teléfono normal (no WhatsApp). Fotos de cada persona en el bloque 2.
- **Voz:** botón «🔊 Escuchar» siempre arriba a la derecha; lee la pantalla solo al pulsarlo. Volver siempre arriba a la izquierda.
- **Juegos, de menos a más:** Refranes → Parejas → Sopa de letras → (más adelante brisca, dominó…).
- **Motivación (que quieran entrar y recomendarla):** estrellas por partida que nunca se pierden; una planta que crece con ellas (🌱→🌷→🌳) en el inicio; racha de días con mensaje amable, sin regañar; sorpresa diaria (refrán del día, pregunta del día); botón «📲 Retar a un amigo» que abre WhatsApp con un mensaje y el enlace.
- **Entre partidas:** a veces, «¿Esto es un engaño? Sí / No» con un mensaje falso real (como mucho una vez al día, se puede saltar).
- **Noticias automáticas:** un robot de GitHub (GitHub Actions) recoge cada mañana titulares de fuentes públicas (p. ej. RTVE), quita sucesos y guarda titular + frase + enlace. Si falla, se ven las del día anterior.
- **Sin mantenimiento:** Manuel no quiere estar pendiente a diario → contenido preparado para un año y todo automático.
- **Aprender el móvil = camino tipo Duolingo** (idea de Manuel, 11/12/2026): test inicial de sí/no (no examen) que le coloca en el camino; antes, elegir con dibujos Android o iPhone; una lección de 3 minutos al día que se practica en su propio móvil («¿Lo ha conseguido?»); niveles: 1 Lo básico, 2 WhatsApp, 3 Fotos, 4 Día a día, 5 Seguro en internet (poco). Las lecciones se desbloquean al hacer la anterior (no por días). La racha solo da premios y nunca regaña ni quita lo conseguido.
- **Funciones que se desbloquean al avanzar en las clases** (idea de Manuel): se irán añadiendo funciones nuevas que se ganan aprendiendo (radio, juegos nuevos, flores para la planta…). **Llamar y «¿Es un engaño?» nunca se bloquean.**
- **Noticias:** una por pantalla, titular grande, «Siguiente →», secciones con dibujos (España, Deportes, Buenas noticias, El tiempo), sin sucesos. Con **el tiempo de hoy** (también pequeño en el inicio) y **la radio**.
- **Recuerdos → «Contar mi vida»:** una pregunta al día, se contesta grabando la voz y se manda a la familia (en iPhone mandar audio puede fallar).
- **Menos ciberseguridad:** que sea su app favorita; la seguridad va integrada, no como tema principal.
- **Solo España** por ahora. Manuel tiene **3 personas mayores** para probar.
- Antes de programar algo nuevo, proponer el diseño y esperar a que Manuel lo apruebe.

## Pruebas con mayores
Después de cada cambio importante, la pruebo con mi abuelo u otro mayor: en SU móvil, sin explicarle nada, observando qué pulsa. Preguntarle también si alguna vez le han intentado engañar.

## Más adelante (no ahora)
Red social real (mejor con grupos reales: hogar del jubilado, barrio), servidor (Supabase), IA en el comprobador (necesita función de servidor para guardar la clave), app instalable (PWA), privacidad y aviso legal.
