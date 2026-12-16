# Feature Specification: Borrar los 5 estilos antiguos

**Feature Branch**: `claude/eloquent-einstein-2ouzcp`

**Created**: 2026-12-16

**Status**: Hecho (16/12/2026)

**Input**: User description: "Borrar estilos antiguos" (idea 2 de docs/para-manana.md: quitar los
5 estilos que ya no se usan para que la web sea más corta y fácil de retocar).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Nada cambia para quien la usa (Priority: P1)

Carmen abre El Rincón como cada día y lo ve exactamente igual: mismas pantallas, colores, botones
y textos. Quien tenía guardado un estilo antiguo sigue viendo «papel y tinta».

**Why this priority**: es una limpieza por dentro; si algo se ve distinto, está mal hecha.

**Independent Test**: fotos de 40 pantallas antes y después, comparadas píxel a píxel.

**Acceptance Scenarios**:

1. **Given** cualquier pantalla, **When** se abre después de la limpieza, **Then** se ve igual que antes.
2. **Given** una persona con el estilo B (u otro) guardado, **When** entra, **Then** ve papel y tinta.

---

### User Story 2 - Más fácil de retocar (Priority: P2)

Quien mantenga la web (Manuel con Claude) encuentra un único diseño, sin reglas muertas que confundan.

**Independent Test**: no queda ninguna regla de los estilos a…e ni la pantalla de elegir estilo.

**Acceptance Scenarios**:

1. **Given** css/rincon.css, **When** se busca `data-tema=a|b|c|d|e`, **Then** no aparece.
2. **Given** la dirección `#estilo`, **When** se abre, **Then** lleva al inicio.

### Edge Cases

- Copia instalada en el móvil (app): la lista de archivos guardados ya no incluye las fotos de estilos.
- `cfg.tema` guardado se respeta como dato (no se borra), pero no se usa.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Las pantallas MUST verse idénticas antes y después (salvo los juegos, que cambian solos).
- **FR-002**: MUST desaparecer de css/rincon.css toda regla que solo sirva a los estilos a…e.
- **FR-003**: MUST desaparecer el código que ya no se ejecuta de esos estilos y la pantalla «¿Qué estilo le gusta más?» con sus fotos.
- **FR-004**: Las pruebas (pantallas, comprobador de timos, accesibilidad) MUST seguir pasando.
- **FR-005**: Lo borrado MUST poder recuperarse (historia de Git y `_copia_seguridad_v2/`).

## Success Criteria *(mandatory)*

- **SC-001**: 0 diferencias en las fotos comparadas.
- **SC-002**: css/rincon.css notablemente más corto (al menos 100 reglas menos).
- **SC-003**: 0 fallos en `pruebas/pantallas.js`, `pruebas/comprobador.js` y axe.

## Assumptions

- js/alegria.js (cielo según la hora del estilo Ilustrado) se deja para otra limpieza: no es parte de los estilos de css/rincon.css.
