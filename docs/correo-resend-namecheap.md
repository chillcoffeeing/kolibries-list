# Correo con Resend y DNS en Namecheap

Guía para dejar funcionando la bienvenida de la lista de fundadores: el subdominio de la web, el
dominio de envío verificado en Resend y la clave en el VPS. Tiempo: unos 30 minutos más la espera
del DNS (normalmente minutos; Resend avisa que puede tardar hasta 72 horas).

> **El dominio es bysensei.com.** `kolibries.com` no es nuestro (está a la venta en NamePros, con
> `v=spf1 -all` y DMARC `p=reject`): no sirve para enviar ni para recibir. Si algún día se compra,
> se repite esta guía con ese dominio.

| Qué | Valor |
|---|---|
| Remitente (`RESEND_FROM`) | `Kolibries <hola@mail.bysensei.com>` |
| Respuestas (`RESEND_REPLY_TO`) y contacto de la página | `hola@bysensei.com` (reenvío de correo de Namecheap) |
| Dominio en Resend | `mail.bysensei.com`: un subdominio solo para envíos, así un problema de reputación nunca toca el correo de `bysensei.com` |

## Dónde vive el DNS de bysensei.com

En Namecheap BasicDNS (`dns1/dns2.registrar-servers.com`): todo se carga en Namecheap → Domain
List → `bysensei.com` → **Manage** → **Advanced DNS**. No en el cPanel.

Su correo entra por **Email Forwarding** de Namecheap (MX `eforward1…5.registrar-servers.com` y
SPF `include:spf.efwd.registrar-servers.com`). Nada de esta guía lo toca.

## Paso 0 · El subdominio de la web (kolibries.bysensei.com)

Hecho el 2026-12-17. En **Advanced DNS → Host Records**:

| Type | Host | Value | TTL |
|---|---|---|---|
| A Record | `kolibries` | `89.117.150.199` | Automatic |

## Paso 1 · Agregar el dominio en Resend

1. Entrar a resend.com con la cuenta que va a enviar.
2. **Domains → Add Domain** → `mail.bysensei.com`.
   **Region:** São Paulo (`sa-east-1`) si el público es sobre todo Latinoamérica. No se puede
   cambiar después.
3. Resend muestra los registros (pantalla «Fill in your DNS Records»). Deja **Enable Sending**
   encendido y **Enable receiving** apagado (la app no recibe correo). Los valores salen cortados
   con `[…]`: cópialos con el botón de copiar de cada fila, nunca a mano.

**Regla de oro:** en *Host* va solo lo que Resend muestra **antes** de `bysensei.com`. Si Resend
dice `send.mail.bysensei.com`, en Namecheap escribes `send.mail`. Si pegas el nombre completo,
queda duplicado (`send.mail.bysensei.com.bysensei.com`) y nunca verifica.

## Paso 2 · Cargar los registros (Advanced DNS → Host Records)

**Advanced DNS → Host Records → Add New Record**, TTL Automatic, uno por fila:

| Type | Host | Value (copiado de Resend) |
|---|---|---|
| TXT Record | `resend._domainkey.mail` | el `p=MIGf…QIDAQAB` completo (DKIM) |
| CNAME Record | `rsend.mail` | `rsend-sa…mta.net` (SPF) |
| CNAME Record | `send.mail` | `send.for…mta.net` (SPF) |
| TXT Record | `_dmarc` | `v=DMARC1; p=none;` |

El `_dmarc` es para todo `bysensei.com` (hoy no tiene ninguno). `p=none` solo observa: no cambia
qué correo llega. Si algún día aparece otro `_dmarc`, deja uno solo: dos invalidan los dos.

Guardar cada fila con el ✓ verde.

**Ningún registro es MX:** Resend ahora valida SPF con los dos CNAME, así que **Mail Settings
se queda en Email Forwarding** y el correo de `hola@bysensei.com` no cambia.

## Paso 3 · (Ya no aplica) MX de Resend

Versiones anteriores de Resend pedían un MX en `send.mail`, que en Namecheap obliga a pasar Mail
Settings a *Custom MX* y volver a cargar a mano los cinco `eforward1…5.registrar-servers.com` de
`@` (prioridades 10, 10, 10, 15, 20). Si Resend volviera a pedirlo, ese es el cuidado: sin esas
cinco filas deja de llegar el correo a `hola@bysensei.com`.

## Paso 4 · Verificar

1. **Desde tu equipo** (PowerShell):
   ```powershell
   Resolve-DnsName -Type TXT   resend._domainkey.mail.bysensei.com -Server 8.8.8.8
   Resolve-DnsName -Type CNAME rsend.mail.bysensei.com -Server 8.8.8.8
   Resolve-DnsName -Type CNAME send.mail.bysensei.com -Server 8.8.8.8
   Resolve-DnsName -Type TXT   _dmarc.bysensei.com -Server 8.8.8.8
   Resolve-DnsName -Type MX    bysensei.com -Server 8.8.8.8
   ```
   Los cuatro primeros deben devolver lo que cargaste; el último, los cinco `eforward` de siempre.
2. **En Resend** → Domains → `mail.bysensei.com` → **Verify DNS Records**. Con los tres en verde
   pasa a **Verified**. Si sigue en *Pending* después de unas horas, casi siempre es el *Host* o
   un valor mal copiado.

## Paso 5 · La clave de API y el VPS

1. Resend → **API Keys → Create API Key**.
   - Nombre: `kolibries-list-vps`.
   - Permiso: **Full access**. La app crea contactos y segmentos, no solo envía; con una clave de
     solo envío, los registros fallan.
2. Copiarla en ese momento (empieza con `re_`; Resend no la vuelve a mostrar) y ponerla en el VPS:
   ```bash
   ssh sensei-vps
   nano ~/proyectos/kolibries/deploy/vps/.env
   #   RESEND_API_KEY=re_...
   #   RESEND_FROM=Kolibries <hola@mail.bysensei.com>
   #   RESEND_REPLY_TO=hola@bysensei.com
   cd ~/proyectos/kolibries && bash deploy/vps/deploy.sh --no-pull
   ```
   La clave vive solo en ese `.env` (chmod 600): nunca en el repo ni en GitHub.

## Paso 6 · Probar de punta a punta

1. Abrir `https://kolibries.bysensei.com`: ya no debe aparecer el aviso «Vista previa» bajo el
   formulario.
2. Registrarse con un Gmail propio. El «¡Listo!» debe decir «Revisa tu correo…».
3. En Resend:
   - **Emails:** el envío aparece como *Delivered*.
   - **Audience → Contacts:** el contacto está en el segmento «Fundadores Reinventados», con
     `fuente`. La primera vez, la app crea sola los segmentos y las propiedades.
4. En Gmail, abrir el correo → ⋮ → **Mostrar original**: SPF **PASS**, DKIM **PASS** (con
   `d=mail.bysensei.com`) y DMARC **PASS**.
5. Responder el correo: la respuesta tiene que llegar a `hola@bysensei.com`.

## Límites del plan gratis de Resend

- **100 correos por día y 3.000 al mes.** Si un día se pasa el tope, esos registros quedan en el
  segmento «Bienvenida pendiente» y la app los reintenta sola (cada 6 horas).
- **1.000 contactos y 3 segmentos** en el plan de marketing gratis. La app usa 2 segmentos. Al
  acercarse a los 1.000 fundadores, toca pasar a un plan pago.
- 3 dominios.

## Si algo falla

| Síntoma | Causa probable |
|---|---|
| El dominio no verifica | *Host* con el dominio repetido, o el valor DKIM cortado al copiar |
| Dejó de llegar el correo a `hola@bysensei.com` | Se cambió Mail Settings (no hace falta: Paso 2). Volver a *Email Forwarding* |
| Bajo el formulario sigue «Vista previa» | Falta `RESEND_API_KEY` o `RESEND_FROM` en `deploy/vps/.env`, o no se redesplegó |
| «No pudimos guardar tu registro…» | Clave inválida o sin *Full access*. Ver `docker compose -f deploy/vps/compose.yaml logs --tail 50` (líneas `[registro]`) |
| La bienvenida no llega, pero el contacto sí está | Tope diario (queda en «Bienvenida pendiente»), o `RESEND_FROM` no es de `mail.bysensei.com` |
| Cae en spam | SPF/DKIM no pasan en «Mostrar original», o falta el `_dmarc` |
