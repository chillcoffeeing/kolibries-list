# Correo con Resend y DNS en Namecheap

Guía para dejar funcionando la bienvenida de la lista de fundadores: el subdominio de la web, el
dominio de envío verificado en Resend y la clave en el VPS. Tiempo: unos 30 minutos más la espera
del DNS (normalmente minutos; Resend avisa que puede tardar hasta 72 horas).

## Antes de empezar: ¿dónde vive el DNS de cada dominio?

Namecheap puede manejar el DNS de dos formas, y los registros se cargan en lugares distintos:

| En Namecheap → Domain List → Manage → **Nameservers** dice… | Los registros se cargan en… |
|---|---|
| **Namecheap BasicDNS** (o PremiumDNS) | Namecheap → Manage → **Advanced DNS** (caso A) |
| **Namecheap Web Hosting DNS** (`dns1.namecheaphosting.com`, …) | el **cPanel** del hosting → **Zone Editor** (caso B) |

`bysensei.com` está en el caso B: su DNS y su correo siguen en el hosting de Namecheap aunque la web
ya está en el VPS. **No canceles ese hosting** sin mover antes el DNS y el correo.

## Paso 0 · El subdominio de la web (kolibries.bysensei.com)

En el cPanel del hosting de bysensei.com → **Zone Editor** → `bysensei.com` → **Manage** →
**Add Record**:

| Tipo | Nombre | Valor | TTL |
|---|---|---|---|
| A | `kolibries` (cPanel lo completa como `kolibries.bysensei.com.`) | `89.117.150.199` | 300 |

Comprobar (PowerShell): `Resolve-DnsName kolibries.bysensei.com -Server 8.8.8.8` → debe dar
`89.117.150.199`. Con eso ya se puede pedir el certificado (`tls.sh sensei kolibries`).

## Paso 1 · Elegir el dominio de envío

La bienvenida sale de una dirección de un dominio verificado en Resend. Resend recomienda usar un
**subdominio solo para envíos**: si algún día hay problemas de reputación, no tocan el correo
normal de `kolibries.com`.

| Opción | Remitente (`RESEND_FROM`) | Registros en DNS |
|---|---|---|
| **Recomendada:** subdominio `mail.kolibries.com` | `Kolibries <hola@mail.kolibries.com>` | `send.mail`, `resend._domainkey.mail` |
| Dominio raíz `kolibries.com` | `Kolibries <hola@kolibries.com>` | `send`, `resend._domainkey` |

En las dos, `RESEND_REPLY_TO=hola@kolibries.com`: las respuestas a la bienvenida llegan al buzón
normal. Tiene que ser un buzón que alguien lea, porque el correo le pide a la persona que responda.

Ninguna de las dos toca el MX del dominio raíz: los registros de Resend van en `send…`, así que el
correo que hoy recibe `hola@kolibries.com` sigue igual.

## Paso 2 · Agregar el dominio en Resend

1. Crear la cuenta en resend.com (la de Kolibries).
2. **Domains → Add Domain** → escribir `mail.kolibries.com` (o el que elegiste).
   **Region:** la que esté más cerca de tu público (São Paulo, `sa-east-1`, si es sobre todo
   Latinoamérica). No se puede cambiar después.
3. Resend muestra tres registros: **MX** y **TXT (SPF)** en `send…` y **TXT (DKIM)** en
   `resend._domainkey…`. Deja esa pantalla abierta: hay que copiar los valores exactos.

## Paso 3 · Cargar los registros en el DNS

**Regla de oro:** en el campo *Host* va solo la parte que Resend muestra **antes** del dominio. Si
Resend dice `send.mail.kolibries.com`, en Namecheap escribes `send.mail`. Si pegas el dominio
completo, queda duplicado (`send.mail.kolibries.com.kolibries.com`) y nunca verifica.

### Caso A · Namecheap BasicDNS (Advanced DNS)

Namecheap → Domain List → **Manage** en `kolibries.com` → **Advanced DNS**.

**Antes de tocar el MX, mira la sección *Mail Settings***: dice cómo recibe correo hoy
`kolibries.com` (Private Email, Email Forwarding, Gmail o Custom MX). Para agregar el MX de Resend
hay que elegir **Custom MX**, y eso **reemplaza** los MX que Namecheap ponía solo para la opción
anterior. Anota primero los registros MX que hay (por ejemplo, `mx1.privateemail.com` y
`mx2.privateemail.com` para Private Email) y vuelve a cargarlos a mano con Custom MX, o el correo
de `hola@kolibries.com` deja de llegar. Si ya estaba en Custom MX, no hay nada que rehacer.

Registros (TTL **Automatic** en todos):

| Dónde | Type | Host | Value | Priority |
|---|---|---|---|---|
| Mail Settings → Custom MX → Add New Record | MX | `send.mail` | el de Resend, p. ej. `feedback-smtp.sa-east-1.amazonses.com` | `10` (la columna sin título después de Value; si 10 ya está usado en ese host, 20) |
| Host Records → Add New Record | TXT Record | `send.mail` | `v=spf1 include:amazonses.com ~all` | — |
| Host Records → Add New Record | TXT Record | `resend._domainkey.mail` | el `p=MIGf…` completo de Resend | — |

Guardar cada fila con el ✓ verde.

### Caso B · DNS en el hosting de Namecheap (cPanel → Zone Editor)

cPanel → **Zone Editor** → `kolibries.com` → **Manage** → **Add Record** (elige el tipo en el
desplegable). En *Name* escribe lo mismo (`send.mail`, `resend._domainkey.mail`) y cPanel completa
el dominio con un punto al final. TTL 300.

| Tipo | Name | Record | Prioridad |
|---|---|---|---|
| MX | `send.mail` | el de Resend (`feedback-smtp…amazonses.com`) | 10 |
| TXT | `send.mail` | `v=spf1 include:amazonses.com ~all` | — |
| TXT | `resend._domainkey.mail` | el `p=MIGf…` completo | — |

En cPanel, el MX de `send.mail` no afecta el correo del dominio raíz (eso lo controla *Email
Routing*, que no hay que tocar).

### DMARC (recomendado, una sola vez por dominio)

Si `kolibries.com` todavía no tiene un registro `_dmarc`, agrega un TXT en el dominio raíz (cubre
también los subdominios):

| Type | Host | Value |
|---|---|---|
| TXT | `_dmarc` | `v=DMARC1; p=none; rua=mailto:hola@kolibries.com` |

Si ya existe uno, **no agregues otro**: dos `_dmarc` invalidan los dos. `p=none` solo observa; con
las semanas, si todo pasa, se puede endurecer a `p=quarantine`.

## Paso 4 · Verificar

1. **Desde tu equipo** (PowerShell), con los nombres completos:
   ```powershell
   Resolve-DnsName -Type MX  send.mail.kolibries.com -Server 8.8.8.8
   Resolve-DnsName -Type TXT send.mail.kolibries.com -Server 8.8.8.8
   Resolve-DnsName -Type TXT resend._domainkey.mail.kolibries.com -Server 8.8.8.8
   Resolve-DnsName -Type TXT _dmarc.kolibries.com -Server 8.8.8.8
   ```
   Cada uno debe devolver el valor que cargaste. Si alguno dice que no existe, revisa el *Host*
   (la regla de oro de arriba).
2. **En Resend** → Domains → tu dominio → **Verify DNS Records**. Cuando los tres estén en verde,
   el dominio pasa a **Verified**. Si sigue en *Pending* después de unas horas, casi siempre es un
   error al copiar el valor o el host.

## Paso 5 · La clave de API

1. Resend → **API Keys → Create API Key**.
   - Nombre: `kolibries-fundadores-vps`.
   - Permiso: **Full access**. La app crea contactos y segmentos, no solo envía; con una clave de
     solo envío, los registros fallan.
2. Copiarla en ese momento (empieza con `re_`; Resend no la vuelve a mostrar) y ponerla en el VPS:
   ```bash
   ssh sensei@89.117.150.199
   nano ~/proyectos/kolibries/deploy/vps/.env
   #   RESEND_API_KEY=re_...
   #   RESEND_FROM=Kolibries <hola@mail.kolibries.com>
   #   RESEND_REPLY_TO=hola@kolibries.com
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
   `d=mail.kolibries.com`) y DMARC **PASS**.
5. Opcional: mandar la prueba a la dirección que da mail-tester.com (registrándote allí con ella):
   apunta a 9/10 o más.
6. Responder el correo: la respuesta tiene que llegar a hola@kolibries.com.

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
| Bajo el formulario sigue «Vista previa» | Falta `RESEND_API_KEY` o `RESEND_FROM` en `deploy/vps/.env`, o no se redesplegó |
| «No pudimos guardar tu registro…» | Clave inválida o sin permiso *Full access*. Ver `docker compose -f deploy/vps/compose.yaml logs --tail 50` (líneas `[registro]`) |
| La bienvenida no llega, pero el contacto sí está | Tope diario (queda en «Bienvenida pendiente»), o el dominio de `RESEND_FROM` no es el verificado |
| Cae en spam | Falta DMARC, o SPF/DKIM no pasan en «Mostrar original» |
| Dejó de llegar el correo a hola@kolibries.com | Se pasó *Mail Settings* a Custom MX sin volver a cargar los MX del buzón (Paso 3, caso A) |
