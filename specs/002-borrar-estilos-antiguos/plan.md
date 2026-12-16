# Implementation Plan: Borrar los 5 estilos antiguos

**Branch**: `claude/eloquent-einstein-2ouzcp` | **Date**: 2026-12-16 | **Spec**: [spec.md](spec.md)

## Summary
Un pequeño programa de limpieza recorre css/rincon.css regla a regla y quita los selectores
`[data-tema=a…e]` (si una regla se queda sin selectores, se quita entera). En js/rincon.js se
borran las ramas muertas de `botonSeccion` y `cabecera`, la lista `TEMAS` y la pantalla `P.estilo`.
Se quitan img/temas/*.jpg y su entrada en sw.js. Se comprueba con fotos antes/después.

## Technical Context
**Language/Version**: CSS y JavaScript de navegador | **Dependencies**: ninguna nueva
**Testing**: comparación de 80 capturas (360 y 768 px) + pruebas de siempre | **Project Type**: web estática

## Constitution Check
| Principio | Cumple |
|---|---|
| I–III (sencillez, cabe, accesible) | Sí: nada visible cambia; se comprueba con fotos y axe |
| IV Seguridad | Sí: no se toca el comprobador |
| V Papel y tinta | Sí: refuerza el estilo único |
| VI Gratis | Sí |
| Forma de trabajar: punto de vuelta | Sí: Git y `_copia_seguridad_v2/` |

## Project Structure
```text
css/rincon.css   # reglas de los estilos a…e fuera
js/rincon.js     # TEMAS, P.estilo y código muerto fuera
sw.js            # sin img/temas
img/temas/       # borrada
```

## Complexity Tracking
Sin infracciones.
