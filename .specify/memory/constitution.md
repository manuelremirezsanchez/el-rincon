<!--
Sync Impact Report
- Versión: plantilla → 1.0.0 (primera constitución)
- Principios añadidos: I a VI (todos nuevos)
- Secciones añadidas: Límites técnicos, Forma de trabajar, Gobierno
- Pendientes: ninguno
-->
# Constitución de El Rincón

## Core Principles

### I. Se entiende sin explicaciones
Cada pantalla MUST tener una sola idea, frases muy cortas y botones enormes con dibujo.
Nadie MUST tener que «aprender» la web: la ayuda va dentro de lo que la persona ya hace
(llamar, mandar mensajes, jugar). Trato de usted, con cariño; nunca palabras técnicas
como «configuración» o «error».
Razón: en la primera prueba real el abuelo dijo «para entender eso hay que sacarse un curso».

### II. Cabe en cualquier pantalla
Nada se corta ni obliga a hacer zoom en 320, 360, 430 y 768 px de ancho. Los 4 botones
del inicio MUST verse sin bajar en un móvil de 360 × 740. Todo cambio visual MUST pasar
`node pruebas/pantallas.js` sin avisos.
Razón: los mayores usan móviles pequeños, antiguos y con la letra grande.

### III. Accesible y con voz
MUST cumplir WCAG 2.2 AA (contraste, tamaño de toque de al menos 44 px, etiquetas).
Toda pantalla se puede leer en voz alta con «Escuchar». Nada cae, parpadea ni se mueve
en el inicio, y se respeta «reducir movimiento».
Razón: vista cansada, manos que tiemblan y poca costumbre con las pantallas.

### IV. Seguridad y privacidad primero (NO NEGOCIABLE)
La web MUST NOT pedir nunca datos bancarios ni claves. Todo se guarda solo en el
dispositivo (localStorage `rincon.*`, IndexedDB). El comprobador de timos orienta, nunca
dice «está bien», y siempre anima a preguntar a la persona de confianza. Las reglas del
comprobador MUST pasar `node pruebas/comprobador.js`. Las claves secretas viven solo en
el servidor (Cloudflare), nunca en el código.
Razón: el público es el blanco favorito de los timos.

### V. Un solo estilo «papel y tinta»
Papel crema, tinta oscura, títulos Fraunces, texto Atkinson Hyperlegible, botones como
fichas con borde y sombra plana, y un color fijo por sección. Sin emojis como iconos:
dibujos propios en SVG. Fotos solo de Unsplash, Pexels o propias.
Razón: coherencia visual; el rediseño del 15/12/2026 lo eligió Manuel.

### VI. Gratis y sin mantenimiento
Coste 0 €. Sin servidores de pago ni cuentas a nombre de Manuel. Lo que cambia cada día
(noticias, radio) lo hace un robot de GitHub; si falla, se ve lo del día anterior.
Razón: Manuel no puede estar pendiente a diario.

## Límites técnicos

- HTML, CSS y JavaScript sin frameworks ni paso de compilación; publicado en GitHub Pages
  desde la rama `main`.
- Cada pantalla es una función en `P`; la dirección (`#inicio`, `#llamar`…) dice cuál se ve.
- Diseño en `css/papel.css` (`data-tema=f`); dibujos de sección `#g-*` en `index.html`.
- Funciona sin conexión gracias a `sw.js` (primero internet, si no la copia guardada).
- Solo España por ahora.

## Forma de trabajar

- Manuel no programa: los cambios se explican en dos frases sencillas.
- Antes de programar algo nuevo se enseña la propuesta (especificación o boceto) y se espera
  su aprobación.
- Trabajo en bloques pequeños y terminados; cada bloque se comprueba en 360, 430 y 768 px.
- Antes de un cambio grande, copia de seguridad o punto de vuelta en la historia de Git.
- Tras cada cambio importante, prueba con una persona mayor en su propio móvil, sin explicarle.

## Governance

Esta constitución manda sobre las guías de las skills. Lo que Manuel pida en el momento
manda sobre esta constitución; si contradice un principio, se le avisa antes de hacerlo.
Cambiarla exige su aprobación y subir la versión: MAJOR si se quita o cambia un principio,
MINOR si se añade uno, PATCH si solo se aclara. Cada plan (`/speckit-plan`) MUST comprobar
estos principios en su «Constitution Check». `CLAUDE.md` guarda los detalles del día a día.

**Version**: 1.0.0 | **Ratified**: 2026-12-16 | **Last Amended**: 2026-12-16
