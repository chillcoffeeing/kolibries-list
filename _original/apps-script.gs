/**
 * Reinventados · Lista de fundadores
 * Recibe los registros de la landing, los guarda como filas en esta hoja
 * y (opcional) manda el correo de bienvenida con Resend.
 * Para exportar: Archivo → Descargar → CSV (o Excel).
 *
 * Instalación: ver LEEME.md.
 *
 * Propiedades del script (Configuración del proyecto → Propiedades del script):
 *   RESEND_API_KEY  (opcional) clave de API de Resend (empieza con re_)
 *   RESEND_FROM     (opcional) remitente con dominio verificado, ej: Kolibries <hola@kolibries.com>
 *   RESEND_REPLY_TO (opcional) correo para respuestas, ej: hola@kolibries.com
 *   ASSETS_URL      carpeta pública con logo-reinventados-blanco.png y patron.png, ej: https://fundadores.kolibries.com/email
 * Si faltan RESEND_API_KEY o RESEND_FROM, solo se guarda en la hoja.
 */

const HOJA = 'Lista de fundadores';
const COLUMNAS = ['Fecha', 'Nombre', 'Correo', 'Fuente', 'utm_source', 'utm_medium', 'utm_campaign', 'Página', 'Bienvenida'];
const COL_BIENVENIDA = 9;

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = (e && e.parameter) || {};
    const nombre = limpiar(p.nombre, 80);
    const correo = String(p.correo || '').trim().toLowerCase().slice(0, 120);

    if (!nombre || !/^[^\s@=+\-][^\s@]*@[^\s@]+\.[^\s@]{2,}$/.test(correo)) {
      return respuesta({ ok: false, error: 'datos inválidos' });
    }

    const hoja = obtenerHoja();

    // Evita duplicados: si el correo ya está, no se agrega ni se reenvía la bienvenida
    const ultima = hoja.getLastRow();
    if (ultima > 1) {
      const correos = hoja.getRange(2, 3, ultima - 1, 1).getValues().flat().map(String);
      if (correos.indexOf(correo) !== -1) return respuesta({ ok: true, duplicado: true });
    }

    hoja.appendRow([
      new Date(), nombre, correo,
      limpiar(p.fuente, 40), limpiar(p.utm_source, 60), limpiar(p.utm_medium, 60), limpiar(p.utm_campaign, 60),
      limpiar(p.pagina, 200), 'pendiente'
    ]);
    const fila = hoja.getLastRow();
    hoja.getRange(fila, COL_BIENVENIDA).setValue(enviarBienvenida(nombre.replace(/^'/, ''), correo));

    return respuesta({ ok: true });
  } catch (err) {
    console.error(err);
    return respuesta({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Para probar en el navegador que la app web está publicada
function doGet() {
  return respuesta({ ok: true, mensaje: 'La lista de fundadores está funcionando.' });
}

/**
 * Reintenta las bienvenidas que quedaron en "pendiente" o con error
 * (por ejemplo, si un día se pasa el límite de 100 correos del plan gratis).
 * Se puede correr a mano o con un activador diario (ver LEEME.md).
 */
function reenviarPendientes() {
  const hoja = obtenerHoja();
  const ultima = hoja.getLastRow();
  if (ultima < 2) return;
  const datos = hoja.getRange(2, 1, ultima - 1, COLUMNAS.length).getValues();
  let enviados = 0;
  datos.forEach((f, i) => {
    const estado = String(f[COL_BIENVENIDA - 1]);
    if (estado === 'enviado' || estado === 'no configurado' || enviados >= 90) return;
    const r = enviarBienvenida(String(f[1]).replace(/^'/, ''), String(f[2]));
    hoja.getRange(i + 2, COL_BIENVENIDA).setValue(r);
    if (r === 'enviado') enviados++;
  });
}

function enviarBienvenida(nombre, correo) {
  const props = PropertiesService.getScriptProperties();
  const key = props.getProperty('RESEND_API_KEY');
  const from = props.getProperty('RESEND_FROM');
  if (!key || !from) return 'no configurado';

  const cuerpo = {
    from: from,
    to: [correo],
    subject: asuntoBienvenida(nombre),
    html: correoHtml(nombre),
    text: correoTexto(nombre)
  };
  const replyTo = props.getProperty('RESEND_REPLY_TO');
  if (replyTo) cuerpo.reply_to = replyTo;

  const res = UrlFetchApp.fetch('https://api.resend.com/emails', {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + key },
    payload: JSON.stringify(cuerpo),
    muteHttpExceptions: true
  });
  const code = res.getResponseCode();
  if (code >= 200 && code < 300) return 'enviado';
  console.error('Resend ' + code + ': ' + res.getContentText());
  return 'error ' + code;
}

/* ---------- Correo de bienvenida ---------- */
// El diseño vive en el archivo HTML "bienvenida" de este mismo proyecto (Archivo → Nuevo → HTML).
// Marcadores: {{NOMBRE}}, {{ASSETS}} (carpeta pública con logo y patrón), {{RESPONDER_A}}.

function asuntoBienvenida(nombre) {
  return nombre + ', ya eres fundador de Reinventados';
}

function correoHtml(nombre) {
  const props = PropertiesService.getScriptProperties();
  const assets = (props.getProperty('ASSETS_URL') || '').replace(/\/$/, '');
  const responder = props.getProperty('RESEND_REPLY_TO') || 'hola@kolibries.com';
  return HtmlService.createHtmlOutputFromFile('bienvenida').getContent()
    .split('{{NOMBRE}}').join(escapar(nombre))
    .split('{{ASSETS}}').join(assets)
    .split('{{RESPONDER_A}}').join(responder);
}

function correoTexto(nombre) {
  return [
    'Hola, ' + nombre + ':',
    '',
    'Hace unos meses, las tres estábamos frente a la computadora haciéndonos la misma pregunta: «¿y ahora qué?».',
    '',
    'La IA se había llevado el 80 % de nuestros clientes. Era la vida que conocíamos desde hacía casi 10 años.',
    '',
    'Al principio quisimos quejarnos, como muchos. Pero el mundo digital estaba cambiando y, o nos montábamos o nos dejaba el tren. Nos montamos.',
    '',
    'Aprendimos a trabajar con la IA, armamos máquinas que hoy hacen gran parte del trabajo pesado y, mientras seguimos en ese proceso, estamos construyendo Reinventados: una comunidad para reinventarte con clases cortas, acompañamiento real y la IA como herramienta.',
    '',
    'Que te hayas apuntado antes de abrir las puertas nos dice algo importante: no estamos solas en esto. Tú tampoco.',
    '',
    'LO QUE SIGNIFICA SER FUNDADOR',
    '01. Te enteras primero: cuando abramos, el enlace te llega a ti antes de que lo anunciemos en redes.',
    '02. Entras con tu precio de fundador: un precio especial de lanzamiento, solo para esta lista.',
    '03. Recibes recursos mientras esperas: los primeros prompts y plantillas, directo a este correo.',
    '',
    'Te pedimos una sola cosa: responde este correo con una línea. ¿Qué te gustaría lograr al reinventarte? Leemos cada respuesta nosotras mismas, y con lo que nos cuentes vamos armando las primeras clases.',
    '',
    'Nos vemos adentro,',
    'Nati, Jhoar y Mari',
    'Tres hermanas reinventándose con la IA',
    '',
    'P. D. Mientras abrimos, contamos el proceso todos los días en Instagram, con los días buenos y los no tan buenos: @kolibriesr',
    '',
    '--',
    'Recibes este correo porque te uniste a la lista de fundadores de Reinventados. Si no fuiste tú o ya no quieres recibir nuestros correos, responde con la palabra BAJA.'
  ].join('\n');
}

/* ---------- Utilidades ---------- */

function obtenerHoja() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let hoja = libro.getSheetByName(HOJA);
  if (!hoja) {
    hoja = libro.insertSheet(HOJA);
    hoja.appendRow(COLUMNAS);
    hoja.setFrozenRows(1);
    hoja.getRange(1, 1, 1, COLUMNAS.length).setFontWeight('bold');
  }
  return hoja;
}

// Texto plano, sin fórmulas (evita que alguien meta "=..." en la hoja)
function limpiar(v, max) {
  let t = String(v || '').trim().slice(0, max);
  if (/^[=+\-@]/.test(t)) t = "'" + t;
  return t;
}

function escapar(t) {
  return String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function respuesta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
