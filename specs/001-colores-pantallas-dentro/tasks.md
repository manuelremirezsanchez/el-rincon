# Tasks: Colores de sección en las pantallas de dentro

**Input**: spec.md, plan.md, research.md, quickstart.md

## Phase 1: Setup

- [x] T001 Servir la web y hacer capturas «antes» de noticias, resultado y clases (scratchpad)

## Phase 2: Foundational

- [x] T002 Mapa pantalla → color y `data-sec` en `<html>` dentro de `mostrar()` en js/rincon.js
- [x] T003 Reglas base en css/papel.css: `html[data-sec=X]{--o;--oc}` para azul, ciruela y miel

## Phase 3: User Story 1 - Saber dónde estoy por el color (P1) 🎯 MVP

- [x] T004 [P] [US1] Fichas de temas de Noticias con dibujo en círculo (js/dia.js) y color (css/papel.css)
- [x] T005 [P] [US1] Clases: tramos, círculos de lecciones, tarjeta de hoy, barra de progreso y
  elección de móvil en azul (css/papel.css)
- [x] T006 [P] [US1] ¿Es un timo?: tarjeta, «Pegar» y «Usar una foto» en miel (css/papel.css)
- [x] T007 [US1] Comprobar 360/430/768 y axe; capturas «después»

## Phase 4: User Story 2 - Resultado del timo claro (P2)

- [x] T008 [US2] «¿Por qué?» y «Llamar al 017» como fichas iguales con dibujo en círculo
  (js/rincon.js P.resultado, css/papel.css)
- [x] T009 [US2] Comprobar los tres colores (rojo, amarillo, verde) y `node pruebas/comprobador.js`

## Phase 5: User Story 3 - Noticia por dentro (P3)

- [x] T010 [US3] Titular en ficha ciruela claro, «Siguiente» como barra de tinta, barra de
  progreso ciruela (css/papel.css)
- [x] T011 [US3] Comprobar que «Siguiente» se ve sin bajar en 360 × 740

## Phase 6: Polish

- [x] T012 `node pruebas/pantallas.js` y axe en todas las pantallas tocadas
- [x] T013 Actualizar CLAUDE.md y docs/para-manana.md; commit y subir a main

## Dependencies

T002–T003 antes de todo. US1, US2 y US3 son independientes entre sí después.
