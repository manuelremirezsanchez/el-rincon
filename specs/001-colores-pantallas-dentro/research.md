# Research: Colores de sección en las pantallas de dentro

## Decisión 1: cómo saber el color de cada pantalla
- **Decisión**: un mapa en `mostrar()` (rincon.js) de pantalla → color, puesto en `<html data-sec>`.
- **Por qué**: un solo sitio; el CSS lo usa con `html[data-sec=azul]{--o:…;--oc:…}`.
- **Descartado**: poner clases a mano en cada pantalla (más cambios y fácil olvidarse).

## Decisión 2: «¿Por qué?» sigue siendo un desplegable
- **Decisión**: mantener `<details>` (se abre y cierra sin cambiar de pantalla), con aspecto
  de ficha miel y un dibujo de lupa en círculo; «Llamar al 017» como ficha del mismo ancho
  con el dibujo de teléfono.
- **Por qué**: no cambia el funcionamiento que ya conoce el usuario; solo el aspecto.

## Decisión 3: contraste
- Texto siempre en tinta #1f1b16 sobre los colores claros: azul-c, ciruela-c y miel-c dan
  más de 9:1. Los dibujos blancos van sobre el color fuerte (círculos), como en el inicio.
