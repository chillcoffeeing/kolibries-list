// Textos y listas de la landing. Para cambiar copy, se edita aquí; el diseño vive en los componentes.
import type { NombreIcono } from '#lib/components/ui/Icono.svelte';

export const INSTAGRAM = { usuario: '@kolibriesr', url: 'https://www.instagram.com/kolibriesr/' };
export const TIKTOK = { usuario: '@kolibriesr', url: 'https://www.tiktok.com/@kolibriesr' };
export const CORREO_CONTACTO = 'hola@kolibries.com';

/** 2 · Para quién es: [frase en tinta, continuación en gris] */
export const DOLORES: [string, string][] = [
	['Los clientes ya no escriben como antes, ', 'o ahora le piden a la IA lo que antes te pedían a ti.'],
	['Quieres generar ingresos online ', 'y no sabes por dónde empezar.'],
	['Guardas tutoriales y prompts ', 'y todavía no sabes qué herramienta usar.'],
	['No eres de tecnología ', 'y sientes que esto no es para ti. Sí lo es: empiezas con lo que ya usas.']
];

type Tarjeta = {
	etiqueta?: string;
	titulo: string;
	texto: string;
	icono: NombreIcono;
	/** fondo y color del cuadro del ícono */
	fondoIcono: string;
	colorIcono?: string;
};

/** 3 · Qué vas a encontrar (la primera va destacada en azul) */
export const PILARES: Tarjeta[] = [
	{
		etiqueta: 'El lugar',
		titulo: 'La comunidad',
		texto: 'Personas que viven lo mismo que tú. Preguntas, compartes tus avances, celebras lo que logras y nosotras te acompañamos en cada paso.',
		icono: 'comunidad',
		fondoIcono: 'var(--color-lima)',
		colorIcono: 'var(--color-tinta)'
	},
	{
		etiqueta: 'El camino',
		titulo: 'El proceso',
		texto: 'Clases cortas de 2 a 5 minutos, una clase nueva cada semana y una ruta para aprender a usar, crear y convertirlo en ingresos.',
		icono: 'camino',
		fondoIcono: 'var(--color-hielo)',
		colorIcono: 'var(--color-azul)'
	},
	{
		etiqueta: 'La herramienta',
		titulo: 'La IA',
		texto: 'Máquinas listas para usar que hacen el trabajo pesado, para que tu tiempo se vaya en crear. Sin saber de tecnología.',
		icono: 'ia',
		fondoIcono: 'var(--color-hueso)'
	}
];

/** 4 · Nuestra historia: la frase que se enciende palabra por palabra al bajar */
export const HISTORIA = {
	antes: 'La IA se llevó el 80 % de nuestros clientes. O nos montábamos o nos dejaba el tren, y',
	mano: 'decidimos montarnos',
	despues: '.'
};
export const HERMANAS = ['Natalia', 'Jhoar', 'Mari', 'Tres hermanas, freelancers y emprendedoras'];

/** 5 · Máquinas del resto de los cursos (nombres cortos para la lista) */
export const OTRAS_MAQUINAS = [
	'Páginas web',
	'Landings',
	'Embudos',
	'WhatsApp',
	'Correos',
	'Textos',
	'Infoproductos',
	'Plantillas',
	'Herramientas con Claude',
	'Finanzas',
	'Enfoque',
	'Referidos',
	'+ las que vienen'
];

/** 6 · Beneficios de la lista (el primero va destacado en azul) */
export const BENEFICIOS: Tarjeta[] = [
	{
		titulo: 'Tu precio de fundador',
		texto: 'Por confiar en nosotras desde el principio, entras con un precio especial de lanzamiento que es solo para quienes están en la lista.',
		icono: 'etiqueta',
		fondoIcono: 'var(--color-lima)',
		colorIcono: 'var(--color-tinta)'
	},
	{
		titulo: 'Te avisamos primero',
		texto: 'Cuando abramos las puertas, el enlace para entrar te llega primero a ti, antes de que lo anunciemos en redes.',
		icono: 'entrar',
		fondoIcono: 'var(--color-hielo)',
		colorIcono: 'var(--color-azul)'
	},
	{
		titulo: 'Recursos gratis mientras esperas',
		texto: 'Te mandamos al correo los primeros prompts y plantillas que vamos preparando, para que empieces desde ya.',
		icono: 'regalo',
		fondoIcono: 'var(--color-lima)',
		colorIcono: 'var(--color-tinta)'
	},
	{
		titulo: 'El detrás de cámaras',
		texto: 'Ves cómo armamos las máquinas y los cursos, con los días buenos y los no tan buenos.',
		icono: 'ojo',
		fondoIcono: 'var(--color-hueso)'
	}
];
export const INCLUYE = [
	'Clases de 2 a 5 minutos',
	'Más de 15 máquinas',
	'Clases semanales',
	'Rutas de aprendizaje',
	'Comunidad y acompañamiento',
	'Pago único, sin mensualidades'
];

/** 7 · Preguntas (la primera arranca abierta) */
export const PREGUNTAS = [
	{
		p: 'No sé nada de tecnología, ¿es para mí?',
		r: 'Sí. Empiezas con lo que ya usas, cada clase dura de 2 a 5 minutos y las máquinas vienen armadas. Hay una curva de aprendizaje, y para eso estamos nosotras.'
	},
	{
		p: '¿Cómo es el acompañamiento?',
		r: 'Dentro de la comunidad preguntas, compartes tus avances y te respondemos nosotras. Cada semana sumamos una clase nueva, y sigues una ruta según el momento en que estás.'
	},
	{
		p: '¿Qué necesito para usar las máquinas?',
		r: 'Funcionan con tu propia cuenta de Claude. Te mostramos cómo configurarla en la primera clase.'
	},
	{
		p: '¿Apuntarme a la lista tiene costo?',
		r: 'No. Es gratis y no te compromete a nada. Cuando abramos, te escribimos primero a ti con el enlace para entrar.'
	},
	{
		p: '¿Dónde es y desde qué países puedo entrar?',
		r: 'Es en Skool, 100 % online, y está abierto a cualquier persona en el mundo.'
	}
];
