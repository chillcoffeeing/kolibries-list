// Correo de bienvenida a la lista de fundadores.
// Diseño: bienvenida.html (tablas y estilos en línea, compatible con Gmail, Apple Mail y Outlook).
// Marcadores: {{NOMBRE}}, {{ASSETS}} (carpeta pública con logo y patrón), {{RESPONDER_A}}.
// Si cambias el copy, actualiza también la versión de texto plano de abajo.
import plantilla from './bienvenida.html?raw';

export const asunto = (nombre: string) => `${nombre}, ya eres fundador de Reinventados`;

export function html(nombre: string, assets: string, responderA: string) {
	return plantilla
		.replaceAll('{{NOMBRE}}', escapar(nombre))
		.replaceAll('{{ASSETS}}', assets)
		.replaceAll('{{RESPONDER_A}}', escapar(responderA));
}

export function texto(nombre: string) {
	return [
		`Hola, ${nombre}:`,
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

function escapar(t: string) {
	return t.replace(
		/[&<>"']/g,
		(c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!
	);
}
