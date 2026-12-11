# Plan de desarrollo de El Rincón

Antes de lanzarla al público, la app se desarrolla por bloques y se enseña a 3 personas mayores cada cierto tiempo.

## Versión 2 (desde el 11/12/2026)

| Bloque | Qué se hace | Probar con mayores | Estado |
|---|---|---|---|
| 1 | Nueva pantalla de inicio, primera configuración (acompañado/solo), esconder la versión 1 | — | Hecho |
| 2 | «¿Es un engaño?» rehecho: reglas ampliadas, dirección de correo, un solo paso | — | Hecho |
| 2b | Comprobador ampliado por tipos de engaño + 5 estilos (A–E) | — | Hecho |
| 3 | Refranes + estrellas + planta + racha + «Retar a un amigo» | Sí (primera prueba) | Pendiente |
| 4 | Camino de Aprender (tipo Duolingo): Android/iPhone, test de nivel, niveles 1 (Lo básico) y 2 (WhatsApp) | Sí | Hecho (faltan niveles 3–5) |
| 5 | Noticias (una por pantalla) + el tiempo + la radio | — | Pendiente |
| 6 | Contar mi vida (grabar la voz y mandarla a la familia) | Sí | Pendiente |
| 7 | Fotos en Llamar, Parejas, Sopa de letras, más niveles del camino, funciones que se desbloquean | Sí | Pendiente |
| 8 | Noticias automáticas (robot de GitHub cada mañana) | — | Pendiente |

## Versión 1 (plan anterior, como referencia)

| Bloque | Qué se hace | Estado |
|---|---|---|
| 1. Base | Estructura de carpetas, GitHub y publicación de pruebas en GitHub Pages | Hecho |
| 2. Contenido | Más lecciones y retos (un año sin repetir), más guías, revisar textos de estafas | Pendiente |
| 3. Comprobador mejorado | Más reglas y casos reales; después, IA (necesita una función de servidor para guardar la clave en secreto) | Pendiente |
| 4. Primera vez fácil | Bienvenida guiada: letra, persona de confianza, cómo funciona cada botón | Pendiente |
| 5. App instalable | Icono en el móvil y funcionamiento sin internet (PWA) | Pendiente |
| 6. Red social real | Cuentas, servidor (por ejemplo, Supabase), moderación, avisos de números compartidos | Pendiente |
| 7. Antes de lanzar | Privacidad y aviso legal, pruebas con mayores | Pendiente |
| 8. Lanzamiento | Dirección pública y presentación en centros de mayores | Pendiente |

## Dónde se aloja en cada etapa

- Páginas y contenido: GitHub Pages (gratis).
- Base de datos y cuentas: Supabase (gratis hasta cierto uso).
- IA: función de servidor en Cloudflare o Netlify (planes gratis) + coste por uso de la IA.
