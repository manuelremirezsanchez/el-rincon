# El Rincón · Para mañana

Estado a 15 de diciembre de 2026, por la noche.

## Cómo está
- El rediseño «papel y tinta» está publicado y funciona: inicio con foto, 4 fichas de colores, sin emojis y un solo estilo para todos.
- Últimos ajustes publicados:
  - el teléfono sale en una sola línea;
  - el panel de la familia usa siempre el nombre guardado;
  - la pastilla queda «PENDIENTE» en la portada si se pulsa «Luego».
- Comprobado en 360, 430 y 768 px: no se corta nada, no hay fallos de accesibilidad y el detector de timos pasa sus 54 pruebas.

## Lo primero que conviene hacer
1. **Probarla con tu abuelo, en su móvil y sin explicarle nada.** Fíjate en tres cosas:
   - si entiende los dibujos nuevos, sobre todo la pastilla y el escudo del timo;
   - si ve el aviso «PENDIENTE»;
   - si encuentra «Más cosas».
2. Preguntarle si echa de menos las Noticias en el inicio: ahora están en «Más cosas».

## Ideas para seguir (de más a menos útil)
1. ~~Fichas de colores en Noticias, el resultado del timo y las clases~~ (hecho el 16/12 con Spec Kit, en specs/001-colores-pantallas-dentro).
2. Borrar de css/rincon.css los 5 estilos antiguos, que ya no se usan. Así el archivo queda más corto y más fácil de retocar.
3. Una foto propia de su pueblo para la cabecera: solo de Unsplash o Pexels, o hecha por ti.
4. Revisar con tu abuelo los textos de las clases del móvil.

## Si algo no gusta
- Toda la web de antes del rediseño está en `_copia_seguridad_v2/`, y la de antes de las 9 mejoras en `_copia_seguridad/`.
- Para volver a una de esas versiones, pídemelo y la restauro desde la copia (o desde la historia de GitHub).

## Pruebas que se pueden pasar
- `node pruebas/pantallas.js`: mira si algo se corta en 360, 430 y 768 px (antes hay que servir la web con `python3 -m http.server 8765`).
- `node pruebas/comprobador.js`: el detector de timos.
