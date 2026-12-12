# La inteligencia artificial en «¿Este mensaje es un timo?»

**Estado (12/12/2026): APAGADA.** El botón no sale en la web (`datos/ia.js` está vacío).
Todo lo demás está preparado. Ya existen: la llave de Google y el portero `rincon-ia` en Cloudflare
(`https://rincon-ia.rzsz09.workers.dev/`), con la llave guardada como `GEMINI_KEY`.

---

## 1 · Comprobar dónde falla (1 minuto)

Abre: **https://manuelremirezsanchez.github.io/el-rincon/portero/comprobar.html** y toca **«Comprobar»**.
Te dice paso a paso qué va bien (✅) y qué falta (❌), y cómo arreglarlo.

También puedes abrir directamente la dirección del portero:
- `https://rincon-ia.rzsz09.workers.dev/` → debe decir **«✅ Portero de El Rincón»**.
- `https://rincon-ia.rzsz09.workers.dev/?probar=1` → además le hace una pregunta de prueba a Google.

| Lo que ves | Qué pasa | Qué hacer |
|---|---|---|
| La página no carga | La dirección es nueva o está mal escrita | Esperar 10 minutos. Mirar la dirección en Cloudflare → rincon-ia → **Domains** |
| «Hello World!» | El portero tiene el código de ejemplo | Pegar el código (punto 2) |
| ❌ Falta la llave | No está `GEMINI_KEY` | Settings → Variables and Secrets → Add → **Secret** `GEMINI_KEY` |
| ❌ Google no acepta la llave | Llave mal copiada o borrada | Sacar otra en aistudio.google.com y pegarla en `GEMINI_KEY` |
| ❌ No ofrece este servicio desde aquí | El plan gratis no vale en ese país | Avisar a Claude |
| ❌ Ha cambiado el nombre de su IA | Google ha retirado el modelo | El portero ya prueba 4 nombres. Si fallan todos, avisar a Claude |
| ✅ Google contesta | ¡Todo bien! | Decir a Claude: **«enciende la IA»** |

## 2 · Poner el código del portero

### Opción A: a mano (5 minutos)
1. Cloudflare → **Workers & Pages** → **rincon-ia** → **Edit code** (arriba a la derecha).
2. Borrar todo lo que hay en el cuadro (Ctrl + A y luego Suprimir).
3. Abrir https://github.com/manuelremirezsanchez/el-rincon/blob/main/portero/portero.js y tocar el botón **copiar** (dos cuadraditos, arriba a la derecha del código).
4. Pegar en Cloudflare (Ctrl + V) y tocar **Deploy**.
5. Comprobar (punto 1).

### Opción B: que GitHub lo suba solo (10 minutos, una vez y para siempre)
Así, cada vez que Claude mejore el portero, se sube solo a Cloudflare.
1. **Token de Cloudflare:** Cloudflare → arriba a la derecha, el muñequito → **Profile** → **API Tokens** → **Create Token** → plantilla **«Edit Cloudflare Workers»** → **Use template** → abajo **Continue to summary** → **Create Token**. Copia el token (es secreto, no se lo pases a nadie).
2. **Número de cuenta:** está en la dirección de Cloudflare, justo después de `dash.cloudflare.com/` (en tu caso empieza por `889cdea…`). También sale en **Workers & Pages**, a la derecha, como «Account ID».
3. **Guardarlos en GitHub:** https://github.com/manuelremirezsanchez/el-rincon/settings/secrets/actions → **New repository secret**:
   - Nombre `CLOUDFLARE_API_TOKEN`, valor: el token del paso 1.
   - Nombre `CLOUDFLARE_ACCOUNT_ID`, valor: el número del paso 2.
4. **Lanzarlo:** https://github.com/manuelremirezsanchez/el-rincon/actions → **«Subir el portero de la IA»** → **Run workflow**. Cuando salga ✅ verde, el portero tendrá el código bueno.
5. Comprobar (punto 1).

## 3 · Encenderla en la web
Cuando la comprobación diga «✅ Google contesta», dile a Claude **«enciende la IA»**.
Claude pondrá la dirección del portero en `datos/ia.js` y aparecerá el botón **«🤖 Pedir otra opinión a la inteligencia artificial»** debajo del resultado.

---

## Cómo funciona (para entenderlo)
1. La persona comprueba un mensaje y sale el resultado de siempre (rojo, amarillo o verde, sin internet).
2. Si toca el botón 🤖, la web avisa de que el mensaje irá a Google y pide no mandar contraseñas, códigos ni datos del banco.
3. La web se lo pasa al **portero** (Cloudflare). El portero le añade la llave secreta y se lo pregunta a **Gemini** (Google).
4. Gemini contesta «timo / dudoso / normal» con una explicación sencilla, y la web la enseña. Nunca dice «está bien»: siempre añade «ante la duda, pregunte».

### Protecciones
- La llave nunca está en la web: solo en Cloudflare.
- El portero solo atiende a la web de El Rincón.
- Cada móvil puede preguntar 5 veces al día, y el portero no admite más de 20 al día desde la misma conexión.
- Si Google cambia el nombre de su IA, el portero prueba otros 3 nombres solo. Con la variable `MODELO` en Cloudflare se puede poner uno nuevo.
- Si falla cualquier cosa, la web dice «Ahora no ha podido contestar» y el comprobador normal sigue funcionando.

### Privacidad
El mensaje que se revisa viaja a Google. En el plan gratis, Google puede usarlo para mejorar su IA.
Por eso la web avisa antes de enviar y pide no mandar datos privados.

### Coste
0 €. **Nunca metas una tarjeta** en Google ni en Cloudflare. Si algún paso la pide, para y avisa a Claude.
