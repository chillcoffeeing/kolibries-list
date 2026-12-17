# Lista de fundadores · Reinventados Lab

Landing de la lista de espera de Reinventados Lab, en `https://kolibries.bysensei.com`.
SvelteKit 3 (Svelte 5) + Tailwind CSS 4 + motion + Resend. Corre en el VPS de Kolibries como
proyecto `kolibries` del inquilino `sensei` (repo `kolibries-vps`), puerto local 8121.

`_original/` guarda el HTML de partida (la meta visual) y la integración vieja con Google Sheets.
La versión nueva se comparó píxel a píxel con ese HTML a 1440, 1024, 800 y 390 px de ancho, con
0 píxeles de diferencia. Cuando la apruebes, se puede borrar.

## Cómo funciona

```
Formulario (popup o cierre) ── POST ?/registro ──► servidor SvelteKit (src/routes/+page.server.ts)
                                                     │
                                                     ├─► Resend · contacto en el segmento "Fundadores Reinventados"
                                                     │     (nombre, fuente y utm como propiedades)
                                                     └─► Resend · correo de bienvenida
```

- **La lista vive en Resend:** Audience → Contacts. Ahí se ve, se filtra y se exporta a CSV. Más
  adelante, las campañas a toda la lista se mandan desde ahí mismo (Broadcasts) al segmento
  "Fundadores Reinventados".
- **Duplicados:** si el correo ya está en la lista, no se crea otro contacto ni se reenvía la bienvenida.
- **Tope diario del plan gratis** (100 correos por día): si la bienvenida no sale, el contacto queda
  en el segmento "Bienvenida pendiente" y se reintenta solo, cada 6 horas y después de cada envío
  que sale bien.
- **Segmentos y propiedades** (`fuente`, `utm_source`, `utm_medium`, `utm_campaign`) se crean solos
  la primera vez. No hay que preparar nada en Resend aparte del dominio y la clave.
- **Sin clave de Resend:** la página funciona en *vista previa*. Muestra el aviso bajo el formulario
  y no guarda nada.
- **Protección:** campo trampa para bots, como máximo 6 registros por IP cada 10 minutos, validación
  en el navegador y en el servidor, y el CSRF de SvelteKit (solo acepta envíos desde el propio dominio).
- **Funciona sin JavaScript:** el formulario se envía normal y la página vuelve con el «¡Listo!».

## Estructura

```
src/
  app.css                      tokens del kit (@theme) y primitivos: .wrap .sec .mano .eyebrow .tag-lima .btn-pop
  app.html                     fuentes de Google y la clase .js (los bloques arrancan ocultos)
  env.ts                       variables de entorno (las tres de Resend, opcionales)
  routes/+page.svelte          arma la página con las secciones
  routes/+page.server.ts       acción ?/registro (validación, freno por IP, Resend)
  lib/contenido.ts             TODOS los textos y listas: para cambiar copy, se edita aquí
  lib/animaciones/             revelar.ts (aparición al hacer scroll) y visibilidad.ts, con motion
  lib/estado/ui.svelte.ts      popup abierto y secciones a la vista (para el botón flotante)
  lib/lista/validacion.ts      reglas del formulario (navegador y servidor)
  lib/server/fundadores.ts     Resend: contactos, segmentos, bienvenida y reintentos
  lib/server/correo/           el correo de bienvenida (bienvenida.html + texto plano)
  lib/components/
    secciones/                 Hero, ParaQuien, QueEncontraras, Historia, Maquinas, Beneficios, Preguntas, Cierre, Pie
    maquetas/                  TarjetaMaquina y las tres maquetas animadas (reels, redes, marca)
    lista/                     FormularioFundador, ModalFundador, BotonFlotante
    ui/                        BotonPop, Flecha, Icono, LogoReinventados, PatronTriangulos
static/email/                  logo y patrón que carga el correo de bienvenida
deploy/vps/                    Dockerfile, compose.yaml, deploy.sh, .env.example
```

Criterio de estilos: Tailwind para el layout, los tamaños y los colores de cada componente; CSS con
alcance del componente (`<style>`) para las piezas con pseudo-elementos y keyframes (maquetas,
acordeón, popup). Los colores, las curvas y los cortes del diseño son tokens en `@theme`: `bg-azul`,
`text-gris`, `rounded-tarjeta`, `ease-suave`, `md:` (800 px), `lg:` (960 px) y `xl:` (1100 px).

Animaciones: las de CSS (salto y brillo del botón, maquetas, ratón del hero) siguen igual que en el
original. motion lleva las de JavaScript: la aparición al hacer scroll (`inView` + `animate`), las
palabras que se encienden en «Nuestra historia» (`scroll`) y el botón flotante (`inView`). Con
«reducir movimiento» activado en el sistema, todo aparece quieto.

## Desarrollo

```bash
pnpm install
cp .env.example .env     # vacío = vista previa
pnpm dev                 # http://localhost:5173
pnpm check               # tipos
pnpm build && node build # como en producción (PORT=3000 por defecto)
```

Enlaces con origen, para saber de dónde llega cada registro (se guardan en el contacto):

```
https://kolibries.bysensei.com/?utm_source=instagram&utm_medium=bio&utm_campaign=fundadores
https://kolibries.bysensei.com/?utm_source=instagram&utm_medium=dm&utm_campaign=reinventados
https://kolibries.bysensei.com/?utm_source=tiktok&utm_medium=bio&utm_campaign=fundadores
```

Opcional: `static/fotos/logo.png` reemplaza en el pie el punto de color por el logo de Kolibries.

## Despliegue

Una vez montado, cada push a `main` despliega solo (`.github/workflows/deploy.yml`): verifica tipos
y build, entra por SSH como `sensei` y corre `deploy/vps/deploy.sh`, que construye, arranca,
comprueba y vuelve solo a la versión anterior si algo falla. A mano: Actions → Deploy → Run
workflow (deploy o rollback).

### Puesta en marcha (una vez)

1. **DNS:** registro A `kolibries` → `89.117.150.199` en la zona de bysensei.com (ver
   [docs/correo-resend-namecheap.md](docs/correo-resend-namecheap.md) › Paso 0).
2. **VPS (repo kolibries-vps, ya tiene `inquilinos/sensei/proyectos/kolibries.conf`):**
   ```bash
   bash subir.sh                                   # en tu equipo, con el commit hecho
   ssh contabo
   sudo bash ~/kolibries-vps/provision.sh --check sensei
   sudo bash ~/kolibries-vps/provision.sh --apply sensei     # sitio nginx en HTTP
   sudo bash ~/kolibries-vps/tls.sh sensei kolibries --check  # con el DNS ya propagado
   sudo bash ~/kolibries-vps/tls.sh sensei kolibries --apply --email <correo>
   sudo bash ~/kolibries-vps/provision.sh --apply sensei     # ahora con HTTPS
   ```
3. **Repo en GitHub:** `chillcoffeeing/kolibries-list` (ya creado y subido).
4. **Clon en el VPS, como `sensei`** (si el repo es privado, igual que `sensei-studio`: con una
   deploy key de solo lectura):
   ```bash
   ssh sensei@89.117.150.199
   git clone <url-del-repo> ~/proyectos/kolibries
   cd ~/proyectos/kolibries
   cp deploy/vps/.env.example deploy/vps/.env && chmod 600 deploy/vps/.env
   nano deploy/vps/.env           # RESEND_API_KEY (ver el manual de correo)
   bash deploy/vps/deploy.sh
   ```
5. **GitHub Actions:** Settings → Environments → `production` → secret `VPS_SSH_KEY` con la llave
   privada cuya pública es `inquilinos/sensei/llaves/github-actions.pub` (la misma de `sensei-studio`).

## Checklist antes de compartir

- [ ] `https://kolibries.bysensei.com` abre con candado y sin el aviso de vista previa.
- [ ] El dominio aparece como **Verified** en Resend.
- [ ] Un registro de prueba aparece en Resend → Contacts, en el segmento "Fundadores Reinventados",
      con su fuente.
- [ ] La bienvenida llega a la bandeja de entrada (Gmail y Outlook, y no a spam), con el logo y el
      patrón visibles.
- [ ] Responder el correo de prueba: la respuesta llega a hola@kolibries.com.
- [ ] Probar el mismo correo dos veces: no se duplica ni llega otra bienvenida.
- [ ] Probar en el celular: botón flotante, popup y formulario del cierre.
- [ ] Revisar los textos con las socias (sobre todo la promesa del precio de fundador).
- [ ] Agregar un enlace a la política de privacidad en el pie si se va a pautar.
- [ ] Borrar de Resend los contactos de prueba antes de lanzar.
