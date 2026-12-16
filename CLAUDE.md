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
- index.html + css/rincon.css + js/*.js: **versión 2**. Cada pantalla es una función en `P`; la dirección (#inicio, #llamar…) dice cuál se ve. `js/rincon.js` arranca al final y expone `window.R` (P, st, cfg(), guardar, ganar, marcarDia, EXTRAS, decir…) para las demás piezas:
  - **js/rincon.js**: primera vez (#bienvenida, #nombre, #gustos, #personas, #letra), inicio, #mas, #llamar (fotos, WhatsApp, 112), #engano/#resultado (foto del mensaje con Tesseract.js desde CDN, 017), Aprender (#aprender, #leccion, #bien…), panel #familia (aviso + panel) y #cambiar-*. Lee `?text=` (compartir desde WhatsApp, Android) y va a #resultado.
  - **js/juegos.js**: #jugar, #refranes, #parejas, #engano-juego, #sopa (10 ⭐), #epoca (20 ⭐), #fin (estrellas, «Retar a un amigo», pregunta del engaño 1 vez al día), #planta. Contenido en datos/juegos.js.
  - **js/practica.js**: «Practique aquí», el móvil de juguete con mano 👆 que comprueba cada paso. Cada lección con `practica:'id'` en datos/camino.js usa S[id]. `real:` añade algo en su móvil de verdad (sonido, batería, WhatsApp, cámara).
  - **js/dia.js**: #tiempo (Open-Meteo, sin clave), #radio (datos/radios.json o radio-browser; sigue sonando con barra abajo), #noticias/#noticia (datos/noticias.json), #recuerdos y #libro (Contar mi vida: audio en IndexedDB, texto en localStorage, imprimible), #avisos y #avisos-editar (pastillas y citas) y #alarma («⏰ Que suene», 13/12/2026: una web no puede poner alarmas, así que guía para ponerla en el Reloj del móvil, con práctica en el móvil de juguete; opcional calendario: Google en Android, .ics en iPhone). Con El Rincón abierto, a la hora de la pastilla (hasta 30 min) o 1 h antes de la cita suena, vibra y sale en grande «Ya me la he tomado» (`rincon.sonado`), #lupa (cámara).
  - **js/familia.js**: amplía el panel: #familia-mensaje, -fotos, -cumples, -pueblo, -ver (voz automática, velocidad, contraste), -app (instalar), -enlace (#importar=… para preparar desde otro móvil y copia de seguridad), -uso (qué abre y dónde se lía, solo en el móvil). También la opinión con caritas (desde el 3.er día).
  - **js/alegria.js** (12/12/2026, «que tenga vida»): en el estilo B el color del cielo cambia con la hora (sol de día, luna de noche) y salen nubes quietas si está nublado. **13/12/2026: Manuel pidió quitar hojas, nieve, lluvia, luces, estrellas y fuegos 🔥 porque no se entendían: nada debe caer, parpadear ni moverse en el inicio.** La racha usa 📅 y palabras, nunca 🔥. Frase del día debajo de los 4 botones (su santo, fiestas, el tiempo, frases amables). **13/12/2026: Manuel pidió quitar del inicio la frase «Hoy es su tercer día seguido…» y la tira de la planta con las estrellas** (siguen en Jugar y en #planta). Confeti y sonido suave al terminar partida o lección (`R.fiesta`). Sorpresa del día en el inicio (adivinanza o chiste, 1 ⭐ una vez al día, `rincon.sorpresaDia`). Contenido en datos/sorpresas.js (adivinanzas, chistes, santos, fiestas). Respeta «reducir movimiento».
  - **Pulido (14/12/2026):** «🔊 Escuchar» se convierte en «Parar» mientras lee (`botonHablando` en js/rincon.js; vigila cada 0,5 s porque hay móviles que no avisan al terminar). Ya no late: hasta el primer uso va resaltado y quieto. Volver y Escuchar llevan dibujos SVG propios (`.ico-top`), sin emoji. Todo lo que se pulsa se hunde igual: una sola regla al final de css/rincon.css («Pulido»). Fundido de 0,16 s al cambiar de pantalla (`#app.entra`, solo opacidad). Color de la barra del móvil según el estilo (`COLOR_BARRA`). Sin menús desplegables ni animaciones en el inicio, a propósito.
  - **Sin emojis** (js/iconos.js, rediseño 15/12/2026): cambia cada emoji de las pantallas por un dibujo de línea propio (mapa EMOJI → DIB) y quita los que no tienen dibujo. No toca: móvil de juguete (.s-movil), cartas de Parejas, caritas de opinión, planta grande y la manzana del iPhone.
  - **Inicio (rediseño 15/12/2026):** foto del día enmarcada con el saludo y «Escuchar» encima → nota de pastilla/cita en terracota (dice «PENDIENTE» si pasó la hora y no está tomada, p. ej. tras pulsar «Luego») → 4 fichas de colores con dibujo en círculo → «Más cosas» (barra de tinta) → sorpresa como recorte → frase del día → «¿Le ayuda un familiar?». Botones por defecto: Llamar, Jugar, Clases del móvil, ¿Es un timo? (Noticias en «Más cosas»).
  - **Foto de fondo del inicio** (13/12/2026, Manuel eligió «foto de fondo»): datos/fotos.js `RINCON.fotosInicio` (f, lugar, autor, web) con fotos en img/fondo/. Una por día detrás del saludo (estilo B), con sombra oscura y letras blancas, y pie «📍 lugar · Foto: autor (Unsplash)». Lista vacía → el dibujo de siempre. En el inicio con foto, la barra de arriba (Escuchar) va transparente encima de la foto (clase `foto-arriba` en <html>, se quita al salir del inicio). Puestas el 13/12/2026 (Unsplash, gratis, confirmado por Manuel): Calpe, Cadaqués, Valencia ×2, Andalucía. `RINCON.fotoBienvenida` (manos de abuelo y nieto) sale arriba en #bienvenida solo si caben los dos botones sin bajar (se encoge o se quita; en casi todos los móviles se quita, se ve en tablets). Descartadas por ser de pago (iStock/Unsplash+): Logroño y otras manos. **Solo fotos de Unsplash/Pexels o propias, nunca de Google Imágenes.**
- **Robot de noticias**: robot/noticias.py + .github/workflows/noticias.yml (cada día 5:20 UTC y a mano). Guarda datos/noticias.json (sin sucesos) y datos/radios.json. Si falla, se quedan los del día anterior.
- **Radios (16/12/2026, arreglo):** en Logroño a la hora de comer sonaba COPE Canarias: el robot aceptaba emisoras con nombre de ciudad («COPE Tenerife», «SER Madrid»). Ahora solo acepta el nombre exacto, descarta direcciones locales (`LOCALES`/`es_local`) y escucha cada emisora antes de guardarla (`suena`: que llegue sonido y que su nombre no diga una región). La web también descarta direcciones locales (`esLocal` en js/dia.js). Desde la nube de Claude no se pueden escuchar las emisoras (red cerrada): se comprueba en el robot de GitHub.
- **App instalable**: manifest.webmanifest (con share_target), sw.js (primero internet, si no la copia guardada), img/icono/*.
- index.html lleva los dibujos SVG (`#i-jugar`, `#i-llamar`, `#i-engano`, `#i-aprender`, `#i-noticias`, `#i-recuerdos`, `#i-radio`, `#i-tiempo`, `#i-avisos`, `#i-lupa`, `#i-rosa`, `#i-planta`).
- **Un solo estilo «papel y tinta»** (rediseño del 15/12/2026, pedido por Manuel): `data-tema=f` siempre (ponerTema ignora cfg.tema, que se guarda sin usarse). Todo el diseño está en **css/papel.css** (papel #f5eee1, tinta #1f1b16, títulos Fraunces, texto Atkinson Hyperlegible, botones como fichas con borde y sombra plana). Cada sección tiene un color fijo (claro de fondo + fuerte en el círculo): llamar verde, jugar terracota, aprender azul, engaño miel, noticias ciruela, radio naranja, tiempo turquesa, recuerdos lavanda, avisos rosa, lupa pizarra. Dibujos blancos de sección en index.html (`#g-*`, se pintan con `glifo(id)`). Los 5 estilos antiguos (a…e), la pantalla #estilo y sus fotos (img/temas) se borraron el 16/12/2026 (mejora 002 de Spec Kit; siguen en `_copia_seguridad_v2/` y en la historia de Git); la primera vez no pregunta el estilo (4 pasos) y el panel no tiene «Estilo». css/rincon.css queda como base común (tamaños y piezas) y css/papel.css pone el aspecto. Copias: `_copia_seguridad` (antes de las 9 mejoras) y `_copia_seguridad_v2` (antes del rediseño).
- js/engano.js: «Comprobar un mensaje». Reglas por tipo de engaño, enlaces, teléfonos, correos, dns.google (solo lo de detrás de la @). Puntos: muy grave 3 → rojo; grave 2 → amarillo, dos → rojo; leve 1; dato 0. Nunca dice «está bien». **Pruebas: `node pruebas/comprobador.js`** (pasarlas siempre tras tocar las reglas).
- datos/camino.js: 5 niveles (Lo básico, WhatsApp, Fotos, Día a día, Seguro en internet), 22 lecciones, 21 con práctica. Progreso en `rincon.aprender`.
- Estrellas `rincon.estrellas` (partida 2, perfecta 3, lección nueva 3, pregunta del engaño 1, recuerdo 2, sorpresa del día 1). Racha general `rincon.racha`. Planta: 🌱0 🌿10 🌷30 🌻60 🌳120 🌸250.
- cartel.html: cartel con QR (img/qr.png) y hoja para nietos, para imprimir.
- **copia/**: la versión del 11/12/2026 antes de las grandes mejoras, entera, por si Manuel quiere volver atrás (se abre en …/el-rincon/copia/). Para volver atrás de verdad: restaurar los archivos desde el commit 2a29fd7.
- **anterior/**: la versión del 12/12/2026 justo antes de los arreglos de la prueba del abuelo (se abre en …/el-rincon/anterior/). Para volver atrás de verdad: restaurar index.html, css/ y js/ desde el commit c4a064d.
- antes.html + css/estilos.css + js/app.js + datos (lecciones, retos, guías, ejemplos): **versión 1**, guardada sin borrar.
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
- **Aprender el móvil (en pantalla: «Clases del móvil» desde el 12/12/2026) = camino tipo Duolingo** (idea de Manuel, 11/12/2026): test inicial de sí/no (no examen) que le coloca en el camino; antes, elegir con dibujos Android o iPhone; una lección de 3 minutos al día que se practica en su propio móvil («¿Lo ha conseguido?»); niveles: 1 Lo básico, 2 WhatsApp, 3 Fotos, 4 Día a día, 5 Seguro en internet (poco). Las lecciones se desbloquean al hacer la anterior (no por días). La racha solo da premios y nunca regaña ni quita lo conseguido.
- **Funciones que se desbloquean al avanzar en las clases** (idea de Manuel): se irán añadiendo funciones nuevas que se ganan aprendiendo (radio, juegos nuevos, flores para la planta…). **Llamar y «¿Es un engaño?» nunca se bloquean.**
- **Noticias:** una por pantalla, titular grande, «Siguiente →», secciones con dibujos (España, Deportes, Buenas noticias, El tiempo), sin sucesos. Con **el tiempo de hoy** (también pequeño en el inicio) y **la radio**.
- **Recuerdos → «Contar mi vida»:** una pregunta al día, se contesta grabando la voz y se manda a la familia (en iPhone mandar audio puede fallar).
- **Menos ciberseguridad:** que sea su app favorita; la seguridad va integrada, no como tema principal.
- **Solo España** por ahora. Manuel tiene **3 personas mayores** para probar.
- Antes de programar algo nuevo, proponer el diseño y esperar a que Manuel lo apruebe.

## Pruebas con mayores
Después de cada cambio importante, la pruebo con mi abuelo u otro mayor: en SU móvil, sin explicarle nada, observando qué pulsa. Preguntarle también si alguna vez le han intentado engañar.

## Forma de trabajar desde el 14/12/2026
Manuel pidió varias veces «ignora el CLAUDE.md» para que mandaran sus mensajes y las skills: lo que pida en el momento manda sobre estos apuntes. Estos apuntes siguen sirviendo para saber cómo está hecha la web. Pruebas de pantallas: `node pruebas/pantallas.js` (con la web servida en el puerto 8765). Lo pendiente está en docs/para-manana.md.

## Spec Kit (16/12/2026)
Reglas del proyecto en `.specify/memory/constitution.md` (6 principios). Cada mejora va en `specs/NNN-nombre/` (spec, plan, tasks). Para que sus guiones funcionen en la nube se instala PowerShell (pwsh) en la sesión. **Mejora 001 (hecha):** Noticias (ciruela), Clases (azul) y ¿Es un timo? (miel) llevan el color de su ficha por dentro: `mostrar()` pone `<html data-sec>` según la pantalla (`SEC_DE` en js/rincon.js) y css/papel.css («Pantallas de dentro») lo usa. En el resultado del timo, «¿Por qué?» y «Llamar al 017» son dos fichas iguales con dibujo; en una noticia, «Siguiente» se queda pegado abajo (`.sig-fijo`). **Mejora 002 (hecha):** borrados los 5 estilos antiguos (css/rincon.css pasó de 641 a unas 500 líneas), comprobado con 80 fotos antes/después sin cambios.

## Skills instaladas (14/12/2026)
En .claude/skills/ (origen y versiones en .claude/skills/ORIGEN.md): **frontend-design** (Anthropic: diseño propio, evitar el «aspecto de IA»), **web-design-guidelines** (Vercel: repaso de accesibilidad, toques, formularios, textos) y **impeccable** (pbakaus, solo sus guías de texto, sin el programa que traía), **accessibility-general** (mgifford) y **unslop-anything** (detector `node .claude/skills/unslop-anything/scripts/detect.js index.html css js --platform web --json`; primera pasada: 147 avisos, 124 por emojis usados como iconos). Las reglas de este CLAUDE.md mandan sobre las de las skills.

## Más adelante (no ahora)
Red social real (mejor con grupos reales: hogar del jubilado, barrio), servidor (Supabase), IA en el comprobador (necesita función de servidor para guardar la clave), app instalable (PWA), privacidad y aviso legal.
- **12/12/2026: IA (segunda opinión), APAGADA por ahora:** botón «🤖 Pedir otra opinión…» en el resultado del timo (avisa de que va a Google, 5 al día por móvil). La web llama a un «portero» (portero/portero.js, Cloudflare Worker gratis `rincon-ia`, https://rincon-ia.rzsz09.workers.dev/, llave GEMINI_KEY en secreto; prueba varios modelos; al abrirlo en el navegador enseña una página de comprobación, con ?probar=1 pregunta a Google). Encender = poner la dirección en datos/ia.js. Comprobar: portero/comprobar.html. Subida automática opcional: .github/workflows/portero.yml (secretos CLOUDFLARE_API_TOKEN y CLOUDFLARE_ACCOUNT_ID). Guía: docs/ia-paso-a-paso.md.
- **12/12/2026:** el dibujo de Jugar es ahora un crucigrama con lápiz (prototipo 4 «Pasatiempos»; los otros 13 están en docs/logos-jugar*.png).
- **12/12/2026:** botones por defecto del inicio: Jugar, Llamar, Clases del móvil, Noticias (quien tenía los de antes sin tocar pasa a estos). «Comprobar un mensaje» se llama «¿Este mensaje es un timo?» y queda en «Más cosas».
- **12/12/2026:** los teléfonos se escriben con espacios solos (687 234 987). WhatsApp en el móvil se abre con `whatsapp://` (sin la página intermedia de wa.me, para que al volver se vea El Rincón); en Android, si no tiene WhatsApp, abre wa.me.
