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
SPF `include:spf.efwd.registrar-servers.com`). Eso importa en el Paso 3.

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
3. Resend muestra tres registros: **MX** y **TXT (SPF)** en `send.mail…`, y **TXT (DKIM)** en
   `resend._domainkey.mail…`. Deja esa pantalla abierta: hay que copiar los valores exactos.

**Regla de oro:** en *Host* va solo lo que Resend muestra **antes** de `bysensei.com`. Si Resend
dice `send.mail.bysensei.com`, en Namecheap escribes `send.mail`. Si pegas el nombre completo,
queda duplicado (`send.mail.bysensei.com.bysensei.com`) y nunca verifica.

## Paso 2 · Los dos TXT (no tocan nada de lo que ya funciona)

**Advanced DNS → Host Records → Add New Record**, TTL Automatic:

| Type | Host | Value |
|---|---|---|
| TXT Record | `send.mail` | `v=spf1 include:amazonses.com ~all` (el que muestre Resend) |
| TXT Record | `resend._domainkey.mail` | el `p=MIGf…` completo de Resend |
| TXT Record | `_dmarc` | `v=DMARC1; p=none; rua=mailto:hola@bysensei.com` |

El `_dmarc` es para todo `bysensei.com` (hoy no tiene ninguno). `p=none` solo observa: no cambia
qué correo llega. Si algún día aparece otro `_dmarc`, deja uno solo: dos invalidan los dos.

Guardar cada fila con el ✓ verde.

## Paso 3 · El MX de Resend (con cuidado: aquí se puede cortar el correo de hola@)

Resend necesita un **MX en `send.mail`** (ahí le rebotan los correos fallidos). En Namecheap, los
MX solo se pueden agregar con **Mail Settings → Custom MX**, y al elegir Custom MX desaparecen los
MX automáticos del reenvío. Si no se vuelven a cargar a mano, **deja de llegar el correo a
`hola@bysensei.com`**.

Antes de empezar:
1. En **Domain → Redirect Email**, saca una captura de las reglas de reenvío (por ejemplo
   `hola@ → tu Gmail`).
2. Anota los MX actuales. Hoy son:

   | Host | Value | Priority |
   |---|---|---|
   | `@` | `eforward1.registrar-servers.com` | 10 |
   | `@` | `eforward2.registrar-servers.com` | 10 |
   | `@` | `eforward3.registrar-servers.com` | 10 |
   | `@` | `eforward4.registrar-servers.com` | 15 |
   | `@` | `eforward5.registrar-servers.com` | 20 |

Después, en **Advanced DNS → Mail Settings**:
1. Cambiar de *Email Forwarding* a **Custom MX**.
2. Cargar las cinco filas de la tabla de arriba, iguales (host `@`).
3. Agregar la de Resend: host `send.mail`, valor el de Resend (p. ej.
   `feedback-smtp.sa-east-1.amazonses.com`), prioridad `10`.
4. Guardar con el ✓ verde. El TXT de SPF de `@` (`include:spf.efwd.registrar-servers.com`) **no se
   borra**: el reenvío lo necesita.

**Probar enseguida** (después de unos 30 minutos): desde otra cuenta, escribir a
`hola@bysensei.com` y confirmar que llega. Si no llega en una hora, volver Mail Settings a
*Email Forwarding* (el correo vuelve como estaba; revisa que las reglas de la captura sigan) y
consultar al soporte de Namecheap cómo combinar el reenvío con un MX en un subdominio.

## Paso 4 · Verificar

1. **Desde tu equipo** (PowerShell):
   ```powershell
   Resolve-DnsName -Type MX  send.mail.bysensei.com -Server 8.8.8.8
   Resolve-DnsName -Type TXT send.mail.bysensei.com -Server 8.8.8.8
   Resolve-DnsName -Type TXT resend._domainkey.mail.bysensei.com -Server 8.8.8.8
   Resolve-DnsName -Type TXT _dmarc.bysensei.com -Server 8.8.8.8
   Resolve-DnsName -Type MX  bysensei.com -Server 8.8.8.8
   ```
   Los cuatro primeros deben devolver lo que cargaste; el último, los cinco `eforward`.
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
| Dejó de llegar el correo a `hola@bysensei.com` | Custom MX sin las cinco filas `eforward` de `@` (Paso 3). Volver a *Email Forwarding* |
| Bajo el formulario sigue «Vista previa» | Falta `RESEND_API_KEY` o `RESEND_FROM` en `deploy/vps/.env`, o no se redesplegó |
| «No pudimos guardar tu registro…» | Clave inválida o sin *Full access*. Ver `docker compose -f deploy/vps/compose.yaml logs --tail 50` (líneas `[registro]`) |
| La bienvenida no llega, pero el contacto sí está | Tope diario (queda en «Bienvenida pendiente»), o `RESEND_FROM` no es de `mail.bysensei.com` |
| Cae en spam | SPF/DKIM no pasan en «Mostrar original», o falta el `_dmarc` |
