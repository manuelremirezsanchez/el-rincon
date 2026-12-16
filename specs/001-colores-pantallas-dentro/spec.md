# Feature Specification: Colores de sección en las pantallas de dentro

**Feature Branch**: `claude/eloquent-einstein-2ouzcp`

**Created**: 2026-12-16

**Status**: Hecho (16/12/2026)

**Input**: User description: "Usa Spec Kit para mejorar la web". Primera mejora elegida de
docs/para-manana.md: «Poner las mismas fichas de colores en las pantallas que aún son
sencillas: Noticias por dentro, el resultado del timo y las clases».

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Saber dónde estoy por el color (Priority: P1)

Carmen pulsa la ficha azul «Clases del móvil» en el inicio. La pantalla que se abre tiene
el mismo azul: los botones son fichas azul claro con el dibujo en un círculo azul fuerte.
Lo mismo pasa con Noticias (ciruela) y con «¿Es un timo?» (miel). Sin leer nada, sabe que
sigue en la sección que ha tocado.

**Why this priority**: es el cambio que más se nota y el que más ayuda a no perderse; hoy
estas pantallas son blancas y parecen de otra web.

**Independent Test**: entrar desde el inicio en Noticias, Clases y ¿Es un timo? y ver que
cada pantalla usa el color de su ficha del inicio.

**Acceptance Scenarios**:

1. **Given** el inicio, **When** pulsa «Noticias», **Then** las fichas de temas (Todas,
   España, Deportes, Buenas noticias, Cultura) salen en ciruela claro con el dibujo en un
   círculo ciruela.
2. **Given** el inicio, **When** pulsa «Clases del móvil», **Then** las opciones de la
   pregunta (manzana sí / no) y las lecciones salen en azul.
3. **Given** el inicio, **When** pulsa «¿Es un timo?», **Then** la pantalla para pegar el
   mensaje usa el color miel en sus botones principales.

---

### User Story 2 - Un resultado del timo claro a la primera (Priority: P2)

Tras comprobar un mensaje, el resultado dice en grande si parece un engaño (rojo), si hay
dudas (amarillo) o si no ha visto nada raro (verde, sin decir nunca «está bien»). Debajo,
los botones «¿Por qué?» y «Llamar al 017» son fichas iguales al resto de la web, con su
dibujo, y caben sin que el texto se apriete.

**Why this priority**: es la pantalla más importante para la seguridad; hoy «¿Por qué?» y
«Llamar al 017» parecen botones sueltos, de distinto tamaño y estilo.

**Independent Test**: comprobar un mensaje de cada tipo (rojo, amarillo y verde) y revisar
la pantalla del resultado.

**Acceptance Scenarios**:

1. **Given** un mensaje de falso paquete, **When** pulsa «Comprobar», **Then** sale el
   aviso rojo y debajo dos fichas del mismo ancho: «¿Por qué?» y «Llamar al 017», cada una
   con su dibujo.
2. **Given** cualquier resultado, **When** lo lee, **Then** sigue viendo la frase
   «Pregunte a alguien de confianza» y el aviso de que orienta pero no es seguro al cien por cien.

---

### User Story 3 - Noticia por dentro más fácil de leer (Priority: P3)

Al abrir una noticia, el titular va en grande sobre una ficha ciruela claro, y «Siguiente →»
es una barra grande y clara al final, igual que «Más cosas» en el inicio.

**Why this priority**: mejora la lectura, pero las noticias se usan menos que las otras dos.

**Independent Test**: abrir Noticias → Todas y pasar tres noticias con «Siguiente».

**Acceptance Scenarios**:

1. **Given** una noticia abierta, **When** la mira, **Then** el titular destaca en su
   ficha y el botón «Siguiente» se ve sin bajar en un móvil de 360 × 740.

---

### Edge Cases

- Letra muy grande (tamaño máximo del panel): los textos de las fichas pasan a dos líneas
  sin cortarse ni salirse.
- Sin internet o sin noticias del día: el aviso de «no hay noticias» también lleva el color
  de la sección.
- iPhone o Android en Clases: el dibujo de la manzana sigue saliendo (es la excepción a
  «sin emojis»).
- Lecciones bloqueadas: se distinguen de las disponibles sin depender solo del color
  (candado y texto).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Cada pantalla de dentro de Noticias, Clases del móvil y ¿Es un timo? MUST
  usar el color de su sección (claro de fondo, fuerte en el círculo del dibujo).
- **FR-002**: Los botones principales de esas pantallas MUST ser fichas con el mismo borde,
  sombra y forma de hundirse que las del inicio.
- **FR-003**: El resultado del timo MUST mantener sus tres colores de aviso (rojo,
  amarillo, verde) por encima del color miel de la sección.
- **FR-004**: El resultado MUST seguir sin decir nunca «está bien» y MUST seguir animando a
  preguntar a una persona de confianza.
- **FR-005**: «¿Por qué?» y «Llamar al 017» MUST tener el mismo tamaño y llevar dibujo.
- **FR-006**: Nada MUST cortarse ni obligar a mover la pantalla de lado en 320, 360, 430 y
  768 px, con la letra normal y con la grande.
- **FR-007**: Los colores MUST cumplir el contraste mínimo AA para el texto.
- **FR-008**: «Escuchar» MUST seguir leyendo cada pantalla igual que ahora.
- **FR-009**: El resto de la web (inicio, Llamar, Jugar, panel de la familia) MUST NOT cambiar.

### Key Entities

- **Sección**: cada parte de la web con su color fijo (noticias ciruela, aprender azul,
  engaño miel). Ya existe; no se crean datos nuevos ni se guarda nada nuevo.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: En las 3 secciones, el 100 % de los botones principales usan el color de su
  ficha del inicio.
- **SC-002**: 0 avisos en la prueba de pantallas (360, 430 y 768 px) y 0 fallos de
  accesibilidad en estas pantallas.
- **SC-003**: Las 54 pruebas del comprobador de timos siguen pasando (no se tocan sus reglas).
- **SC-004**: En la prueba con un mayor, sabe decir en qué sección está sin leer el título.

## Assumptions

- Se reutilizan los colores, fichas y dibujos que ya existen; no hace falta crear dibujos nuevos
  salvo, como mucho, uno para «¿Por qué?».
- El texto de las pantallas no cambia; solo cambia su aspecto.
- Las pantallas de práctica (el móvil de juguete) quedan fuera: ya tienen su propio aspecto.
- Se trabaja en tres bloques, uno por historia, comprobando cada uno antes de seguir.
