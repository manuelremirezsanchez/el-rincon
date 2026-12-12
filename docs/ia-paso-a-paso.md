# Poner la inteligencia artificial en «¿Este mensaje es un timo?» (gratis, unos 15 minutos)

Cuando esté hecho, en el resultado del comprobador saldrá un botón
**«🤖 Pedir otra opinión a la inteligencia artificial»**. Hasta entonces la web funciona igual que siempre.

Hacen falta dos cosas gratis:
1. **Una llave de Google** (para usar su inteligencia artificial, Gemini).
2. **Un «portero» en Cloudflare** (guarda esa llave en secreto y es el único que habla con Google).

> ⚠️ **No metas nunca una tarjeta.** Todo esto es gratis. Si en algún paso te pide tarjeta o pago, para y avísame.

---

## Parte 1 · La llave de Google (5 minutos)

1. Entra en **https://aistudio.google.com** con tu cuenta de Google.
2. Acepta las condiciones si te las pide.
3. Toca **«Get API key»** (Obtener clave de API), y luego **«Create API key»** (Crear clave).
4. Copia la llave que sale (es una ristra larga de letras y números que empieza por `AIza…`).
5. Guárdala un momento en un sitio privado (por ejemplo, una nota de tu móvil).
   **No se la pases a nadie, ni a mí por el chat.**

## Parte 2 · El portero en Cloudflare (10 minutos)

1. Entra en **https://dash.cloudflare.com/sign-up** y crea una cuenta gratis (correo y contraseña). Confirma el correo.
2. En el menú de la izquierda, entra en **«Workers & Pages»** (en algunos casos está dentro de «Compute»).
3. Toca **«Create»** → **«Create Worker»** (o «Start with Hello World»).
4. En el nombre pon: **`rincon-ia`** y toca **«Deploy»** (Desplegar).
5. Toca **«Edit code»** (Editar código).
6. Borra todo lo que hay en el cuadro de código y **pega el contenido del archivo `portero/portero.js`** de este proyecto.
   (Lo puedes abrir en GitHub: https://github.com/manuelremirezsanchez/el-rincon/blob/main/portero/portero.js → botón «Copy raw file», el de los dos cuadraditos).
7. Toca **«Deploy»** arriba a la derecha.
8. Vuelve atrás (a la página del worker `rincon-ia`) → pestaña **«Settings»** (Configuración) → **«Variables and Secrets»** → **«Add»**:
   - Tipo: **Secret**
   - Nombre: **`GEMINI_KEY`** (así, en mayúsculas)
   - Valor: **pega la llave de Google** de la Parte 1
   - Toca **«Deploy»** o «Save».
9. Arriba verás la dirección del portero, algo así:
   **`https://rincon-ia.TUNOMBRE.workers.dev`**

## Parte 3 · Pásame la dirección

Mándame esa dirección (`https://rincon-ia….workers.dev`). **Esa no es secreta**: la llave queda guardada dentro del portero.
Yo la pongo en la web (archivo `datos/ia.js`) y lo probamos juntos.

---

### Cosas a saber
- **Privacidad:** el mensaje que se revisa viaja a Google. En el plan gratis Google puede usarlo para mejorar su IA.
  Por eso la web avisa antes de enviar y pide no mandar contraseñas, códigos ni datos del banco.
- **Límites:** cada móvil puede preguntar 5 veces al día, y el portero no deja más de 20 al día desde la misma conexión.
  Si un día se acaba el plan gratis de Google, sale «Pruebe mañana» y el comprobador normal sigue funcionando.
- **Si Google cambia el nombre de su IA** y deja de contestar: en Cloudflare, en «Variables and Secrets», añade una variable
  normal (no secreta) llamada `MODELO` con el nombre nuevo (por ejemplo `gemini-2.5-flash`). O avísame.
- **Para apagarlo:** basta con dejar vacío `datos/ia.js` (me lo dices y lo hago) o borrar el worker en Cloudflare.
