# Implementation Plan: Colores de sección en las pantallas de dentro

**Branch**: `claude/eloquent-einstein-2ouzcp` | **Date**: 2026-12-16 | **Spec**: [spec.md](spec.md)

## Summary

Al cambiar de pantalla, la web marca en `<html>` a qué sección pertenece (`data-sec`).
Una sola parte nueva de `css/papel.css` usa ese dato para dar a fichas, círculos,
barras de progreso y tarjetas el color de su sección. Los únicos cambios de HTML son el
resultado del timo, que gana dos fichas iguales («¿Por qué?» y «Llamar al 017») con dibujo,
y las fichas de Noticias, que pasan a llevar el dibujo dentro de un círculo.

## Technical Context

**Language/Version**: HTML, CSS y JavaScript de navegador (ES5), sin compilar
**Primary Dependencies**: ninguna nueva
**Storage**: ninguno nuevo (no se guarda nada)
**Testing**: `node pruebas/pantallas.js`, `node pruebas/comprobador.js`, axe-core con Playwright
**Target Platform**: navegadores de móvil (Android, iPhone), tablet y ordenador
**Project Type**: web estática (GitHub Pages)
**Performance Goals**: sin cambios (solo CSS)
**Constraints**: 320–768 px sin desplazamiento lateral; contraste AA; sin emojis como icono
**Scale/Scope**: 7 pantallas: noticias, noticia, engano, resultado, aprender, aprender-movil, pregunta/leccion/bien

## Constitution Check

| Principio | Cumple | Cómo |
|---|---|---|
| I. Sin explicaciones | Sí | El color ayuda a orientarse; no se añade texto |
| II. Cabe en pantalla | Sí | Se pasa `pruebas/pantallas.js` en cada bloque |
| III. Accesible y con voz | Sí | Texto tinta sobre colores claros (≥ 7:1); estado de lecciones con candado y texto, no solo color; axe sin fallos |
| IV. Seguridad (NO NEGOCIABLE) | Sí | No se tocan las reglas del comprobador ni sus textos; se mantiene «pregunte» |
| V. Papel y tinta | Sí | Reutiliza colores `--*-c` y glifos `#g-*` existentes |
| VI. Gratis | Sí | Sin dependencias nuevas |

Resultado: sin infracciones. Tras el diseño, igual.

## Project Structure

### Documentation (this feature)

```text
specs/001-colores-pantallas-dentro/
├── spec.md
├── plan.md        # este archivo
├── research.md
├── quickstart.md
└── tasks.md
```

No hay data-model.md ni contracts/: la mejora no guarda datos ni habla con servidores.

### Source Code (repository root)

```text
js/rincon.js   # mostrar(): pone data-sec; P.resultado: fichas «¿Por qué?» y 017
js/dia.js      # P.noticias: dibujo en círculo dentro de cada ficha de tema
css/papel.css  # bloque nuevo «Pantallas de dentro con el color de su sección»
index.html     # posible glifo nuevo #g-porque (interrogación) si hace falta
```

**Structure Decision**: se mantiene la estructura actual; un mapa pantalla → color en rincon.js.

## Complexity Tracking

Sin infracciones que justificar.
