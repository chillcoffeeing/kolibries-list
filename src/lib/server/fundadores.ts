// Lista de fundadores en Resend: cada registro es un contacto del segmento "Fundadores Reinventados"
// (con nombre, fuente y utm como propiedades) y recibe la bienvenida. Lo que antes hacían la hoja de
// Google y Apps Script. Se ve, se filtra y se exporta a CSV en resend.com → Audience → Contacts.
//
// - Duplicados: si el correo ya es contacto, no se crea otro ni se reenvía la bienvenida.
// - Tope diario del plan gratis (100 correos): si el envío falla, el contacto queda en el segmento
//   "Bienvenida pendiente" y se reintenta solo (tras cada envío que sale bien y cada 6 horas).
// - Segmentos y propiedades se crean solos la primera vez: no hay que prepararlos a mano.
// - Las llamadas a Resend van de una en una (cola): respeta su límite de peticiones por segundo y
//   evita que dos envíos simultáneos del mismo correo creen dos contactos.
import { Resend, type ErrorResponse } from 'resend';
import { RESEND_API_KEY, RESEND_FROM, RESEND_REPLY_TO } from '$app/env/private';
import * as bienvenida from './correo/bienvenida';

export const vistaPrevia = !RESEND_API_KEY || !RESEND_FROM;

const SEGMENTO_FUNDADORES = 'Fundadores Reinventados';
const SEGMENTO_PENDIENTE = 'Bienvenida pendiente';
const PROPIEDADES = ['fuente', 'utm_source', 'utm_medium', 'utm_campaign'] as const;
const REINTENTOS_POR_TANDA = 50;

export type Registro = {
	nombre: string;
	correo: string;
	fuente: string;
	utm: Partial<Record<(typeof PROPIEDADES)[number], string>>;
};
/** enviada: llegó la bienvenida · duplicado: ya estaba en la lista · pendiente: se reintenta luego */
export type Resultado = 'enviada' | 'duplicado' | 'pendiente';

const resend = vistaPrevia ? null : new Resend(RESEND_API_KEY);
let assetsUrl = '';

export function registrar(r: Registro, origen: string): Promise<Resultado> {
	assetsUrl = `${origen}/email`;
	return enCola(async () => {
		const api = cliente();
		const seg = await segmentos();

		const existente = await api.contacts.get({ email: r.correo });
		if (existente.data) return 'duplicado';
		if (existente.error && existente.error.name !== 'not_found') falla('buscar contacto', existente.error);

		const properties = Object.fromEntries(
			[['fuente', r.fuente], ...Object.entries(r.utm)].filter(([, v]) => v)
		);
		const creado = await reintentar(() =>
			api.contacts.create({
				email: r.correo,
				firstName: r.nombre,
				properties,
				segments: [{ id: seg.fundadores }]
			})
		);
		if (creado.error) falla('crear contacto', creado.error);

		if (await enviarBienvenida(r.nombre, r.correo)) {
			void drenarPendientes(5);
			return 'enviada';
		}
		await reintentar(() => api.contacts.segments.add({ email: r.correo, segmentId: seg.pendiente }));
		return 'pendiente';
	});
}

/** Reintenta las bienvenidas que quedaron pendientes (p. ej. por el tope diario). */
function drenarPendientes(max = REINTENTOS_POR_TANDA) {
	return enCola(async () => {
		const api = cliente();
		const seg = await segmentos();
		const lista = await api.contacts.list({ segmentId: seg.pendiente, limit: max });
		if (lista.error) falla('listar pendientes', lista.error);
		for (const c of lista.data.data) {
			if (c.unsubscribed) continue;
			if (!(await enviarBienvenida(c.first_name || 'Hola', c.email))) break; // sigue el tope: otra vez será
			await reintentar(() => api.contacts.segments.remove({ email: c.email, segmentId: seg.pendiente }));
		}
	}).catch((e) => console.error('[fundadores] reintento de pendientes:', e));
}
if (!vistaPrevia) setInterval(() => void drenarPendientes(), 6 * 60 * 60 * 1000).unref();

async function enviarBienvenida(nombre: string, correo: string) {
	const responderA = RESEND_REPLY_TO || undefined;
	const { error } = await reintentar(() =>
		cliente().emails.send({
			from: RESEND_FROM!,
			to: [correo],
			replyTo: responderA,
			subject: bienvenida.asunto(nombre),
			html: bienvenida.html(nombre, assetsUrl, responderA ?? ''),
			text: bienvenida.texto(nombre),
			// Darse de baja respondiendo BAJA (lo dice el pie del correo); ayuda a no caer en spam
			headers: responderA ? { 'List-Unsubscribe': `<mailto:${responderA}?subject=BAJA>` } : undefined
		})
	);
	if (error) console.error(`[fundadores] bienvenida a ${correo} no salió: ${error.name} ${error.message}`);
	return !error;
}

/* ───────── Preparación (una vez por arranque): propiedades y segmentos ───────── */

let preparado: Promise<{ fundadores: string; pendiente: string }> | null = null;

function segmentos() {
	preparado ??= (async () => {
		const api = cliente();
		const props = await api.contactProperties.list({ limit: 100 });
		if (props.error) falla('listar propiedades', props.error);
		const hay = new Set(props.data.data.map((p) => p.key));
		for (const key of PROPIEDADES.filter((k) => !hay.has(k))) {
			const r = await reintentar(() => api.contactProperties.create({ key, type: 'string' }));
			if (r.error) falla(`crear propiedad ${key}`, r.error);
		}
		const lista = await api.segments.list({ limit: 100 });
		if (lista.error) falla('listar segmentos', lista.error);
		const idDe = async (name: string) => {
			const s = lista.data.data.find((x) => x.name === name);
			if (s) return s.id;
			const r = await reintentar(() => api.segments.create({ name }));
			if (r.error) falla(`crear segmento ${name}`, r.error);
			return r.data.id;
		};
		return { fundadores: await idDe(SEGMENTO_FUNDADORES), pendiente: await idDe(SEGMENTO_PENDIENTE) };
	})().catch((e) => {
		preparado = null; // se reintenta en el próximo registro
		throw e;
	});
	return preparado;
}

/* ───────── Utilidades ───────── */

function cliente() {
	if (!resend) throw new Error('Resend sin configurar (RESEND_API_KEY y RESEND_FROM).');
	return resend;
}

let cola: Promise<unknown> = Promise.resolve();
function enCola<T>(tarea: () => Promise<T>): Promise<T> {
	const p = cola.then(tarea, tarea);
	cola = p.catch(() => {});
	return p;
}

/** Reintenta (hasta 3 veces) solo si Resend contesta "demasiadas peticiones por segundo". */
async function reintentar<T extends { error: ErrorResponse | null }>(fn: () => Promise<T>): Promise<T> {
	for (let i = 0; ; i++) {
		const r = await fn();
		if (r.error?.name !== 'rate_limit_exceeded' || i === 3) return r;
		await new Promise((ok) => setTimeout(ok, 600 * (i + 1)));
	}
}

function falla(que: string, e: ErrorResponse): never {
	throw new Error(`Resend (${que}): ${e.name} ${e.statusCode ?? ''} ${e.message}`);
}
