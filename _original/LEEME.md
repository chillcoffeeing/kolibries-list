# Lista de fundadores · Reinventados

Landing de la lista de espera de Reinventados Lab. Es un solo archivo HTML, sin frameworks ni build. Los registros se guardan en una hoja de Google (no hace falta panel de administración ni base de datos propia) y el correo de bienvenida sale con Resend.

## Qué hay en esta carpeta

| Archivo | Para qué |
|---|---|
| `index.html` | La landing completa: estilos, textos, formulario emergente, formulario final y botón flotante. |
| `apps-script.gs` | Código para Google Apps Script: recibe cada registro, lo guarda como una fila en la hoja y manda la bienvenida con Resend. |
| `email/bienvenida.html` | Diseño del correo de bienvenida (plantilla con `{{NOMBRE}}`, `{{ASSETS}}` y `{{RESPONDER_A}}`). |
| `email/logo-reinventados-blanco.png`, `email/patron.png` | Imágenes del correo. Se publican junto con la landing. |
| `LEEME.md` | Esta guía. |

## Cómo funciona

```
Landing (nombre + correo)
   │  POST (fetch, no-cors)
   ▼
Google Apps Script  ──►  Hoja de Google "Lista de fundadores"   ← se ve, se filtra y se exporta
   │
   └──►  API de Resend  ──►  Correo de bienvenida al nuevo fundador
```

Cada fila guarda: fecha, nombre, correo, fuente (popup o formulario final), utm_source, utm_medium, utm_campaign, la página y el estado de la bienvenida (`enviado`, `error ...` o `no configurado`). Si alguien se registra dos veces con el mismo correo, no se duplica ni se le reenvía el correo.

Resend se usa solo para la bienvenida (correo transaccional). Plan gratis: 3.000 correos al mes, con un tope de 100 por día. Si un día se pasa el tope, esas filas quedan con error y se reintentan con `reenviarPendientes` (paso 2, punto 5).

Más adelante, para campañas a toda la lista, se exporta la hoja a CSV y se importa en la herramienta que elijan.

## Paso 1 · Resend

1. Crear la cuenta en resend.com.
2. Domains → Add domain → `kolibries.com` (o un subdominio como `mail.kolibries.com`). Agregar en el DNS del dominio los registros que indica (SPF, DKIM y, recomendado, DMARC) y esperar a que diga **Verified**. Sin dominio verificado solo se puede enviar a la propia cuenta.
3. API Keys → crear una clave con permiso **Sending access**. Copiarla (empieza con `re_`).

## Paso 2 · Google Sheets + Apps Script

1. Crear una hoja de cálculo nueva en la cuenta de Kolibries, por ejemplo "Reinventados · Fundadores".
2. Extensiones → Apps Script → borrar lo que haya y pegar `apps-script.gs`. Luego Archivo (+) → **HTML** → nombrarlo `bienvenida` y pegar el contenido de `email/bienvenida.html`. Guardar.
3. Configuración del proyecto (engranaje) → Propiedades del script → agregar:
   - `RESEND_API_KEY` = la clave del paso 1.
   - `RESEND_FROM` = `Kolibries <hola@kolibries.com>` (con el dominio verificado).
   - `RESEND_REPLY_TO` = `hola@kolibries.com`. Importante: el correo le pide a la persona que responda, así que tiene que ser un buzón que alguien lea.
   - `ASSETS_URL` = la dirección pública de la carpeta `email` una vez publicada la landing, por ejemplo `https://fundadores.kolibries.com/email` (sin barra al final).
4. Implementar → Nueva implementación → tipo **Aplicación web**:
   - Ejecutar como: **Yo**.
   - Quién tiene acceso: **Cualquier usuario**.
   - Autorizar los permisos que pida.
   Copiar la URL que termina en `/exec`. Abrirla en el navegador: debe responder `{"ok":true, ...}`.
5. Opcional, para el tope diario del plan gratis: Activadores (reloj) → Añadir activador → función `reenviarPendientes` → basado en tiempo → cada día. Reintenta las bienvenidas que quedaron con error.

La pestaña "Lista de fundadores" se crea sola con el primer registro.

> Si se cambia el código del script, hay que hacer **Implementar → Gestionar implementaciones → Editar → Nueva versión**, o la URL sigue usando la versión vieja.

## Paso 3 · Conectar la landing

En `index.html`, buscar `CONFIGURACIÓN` (cerca del final) y pegar la URL:

```js
const SHEETS_URL = "https://script.google.com/macros/s/XXXX/exec";
const CORREO_BIENVENIDA = true;
```

Con eso desaparece el aviso de "vista previa". `CORREO_BIENVENIDA` en `true` hace que el mensaje de éxito diga "Revisa tu correo"; si todavía no está Resend, ponerlo en `false`.

## Paso 4 · Publicar

Cualquier hosting estático sirve:

- **Netlify:** arrastrar la carpeta en app.netlify.com/drop y luego conectar el dominio (por ejemplo `fundadores.kolibries.com`).
- **Vercel / GitHub Pages:** subir `index.html` tal cual.
- **WordPress:** una página en blanco con un bloque HTML personalizado, o subirlo como archivo en una subcarpeta del hosting.

Subir también la carpeta `email/` (con `logo-reinventados-blanco.png` y `patron.png`): el correo carga esas imágenes desde ahí. Probar que `https://TU-DOMINIO/email/patron.png` abre en el navegador.

Opcional: crear la carpeta `fotos/` con `logo.png` para que el pie muestre el logo de Kolibries en lugar del punto de color.

## Paso 5 · Enlaces con origen (utm)

Para saber de dónde llega cada registro, usar enlaces así en la bio y en los DMs:

```
https://fundadores.kolibries.com/?utm_source=instagram&utm_medium=bio&utm_campaign=fundadores
https://fundadores.kolibries.com/?utm_source=instagram&utm_medium=dm&utm_campaign=reinventados
https://fundadores.kolibries.com/?utm_source=tiktok&utm_medium=bio&utm_campaign=fundadores
```

Se guardan solos en las columnas utm de la hoja.

## Exportar la lista

En la hoja: **Archivo → Descargar → Valores separados por comas (.csv)** o **Microsoft Excel (.xlsx)**. El CSV se importa directo en Brevo, Mailchimp, Skool o la herramienta que usen después.

Para compartirla con las socias sin dar acceso de edición: Compartir → Lector.

## Checklist antes de compartir

- [ ] La URL `/exec` responde `{"ok":true}` en el navegador.
- [ ] El dominio aparece como Verified en Resend.
- [ ] Un registro de prueba aparece en la hoja con fecha, fuente y "Bienvenida: enviado".
- [ ] El correo de bienvenida llega a la bandeja de entrada (revisar Gmail y Outlook, y que no caiga en spam), con el logo y el patrón visibles.
- [ ] Responder el correo de prueba: la respuesta llega a hola@kolibries.com.
- [ ] Probar el mismo correo dos veces: no se duplica ni llega otra bienvenida.
- [ ] Probar en celular: botón flotante, popup y formulario final.
- [ ] Revisar textos con las socias, sobre todo la promesa del precio de fundador y los recursos gratis.
- [ ] Agregar un enlace a la política de privacidad en el pie si se va a pautar.
- [ ] Borrar los registros de prueba de la hoja antes de lanzar.

## Notas técnicas

- El envío usa `fetch` con `mode: 'no-cors'`: el navegador no puede leer la respuesta, así que la página muestra el mensaje de éxito cuando el envío sale. Los errores reales quedan en Apps Script → Ejecuciones.
- El script usa `LockService` para que dos registros al mismo tiempo no se pisen, evita duplicados por correo y escapa textos que empiecen con `=`, `+`, `-` o `@` para que no se ejecuten como fórmulas.
- La trampa para bots es el campo oculto `email_address_check`: si viene con algo, la página no envía nada.
- Fuentes: Outfit y Gochi Hand (Google Fonts). Colores del kit: principal `#5943ff`, tinta `#17132b`, gris `#e7e8ea`, lima `#c6f74f`, salmón `#fe9c83`; botones en `#D4F53C`.
- Los mockups de las máquinas son ilustrativos (HTML y CSS, sin imágenes).
- Apps Script tiene cuotas diarias que alcanzan de sobra para una lista de espera. La clave de Resend vive solo en las propiedades del script, nunca en la landing.

## El correo de bienvenida

- Asunto: `[Nombre], ya eres fundador de Reinventados` (se cambia en la función `asuntoBienvenida`).
- Texto previo (preheader): "Llegaste antes que nadie. Te contamos por qué esto empezó con un «¿y ahora qué?»." Está al inicio de `bienvenida.html`.
- Estructura: cabecera morada con el patrón de triángulos, logo y etiqueta; historia; tarjeta "Lo que significa ser fundador"; un pedido (responder el correo); firma y P. D.; pie en tinta con redes y cómo darse de baja.
- Tiene versión de texto plano (`correoTexto`) para clientes que no muestran HTML. Si se cambia el copy, actualizar ambas.
- Compatible con Gmail, Apple Mail y Outlook: tablas, estilos en línea, botón y fondo con versión VML para Outlook de escritorio (ahí el patrón se ve; si algún cliente no carga imágenes, queda el morado liso).
- La firma usa Gochi Hand: se ve en Apple Mail y iOS; en Gmail cae a una letra manuscrita del sistema.
