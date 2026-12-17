import { fail } from '@sveltejs/kit';
import { registrar, vistaPrevia } from '#lib/server/fundadores.ts';
import {
	validarCorreo,
	validarNombre,
	FUENTES,
	type Fuente,
	type RespuestaRegistro
} from '#lib/lista/validacion.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = () => ({ vistaPrevia });

// Freno simple por IP (en memoria): cada registro manda un correo, así que nadie debe poder
// usar el formulario para escribirle a cualquiera en bucle.
const VENTANA_MS = 10 * 60 * 1000;
const MAX_POR_VENTANA = 6;
const intentos = new Map<string, number[]>();
function demasiados(ip: string) {
	const ahora = Date.now();
	const recientes = (intentos.get(ip) ?? []).filter((t) => ahora - t < VENTANA_MS);
	recientes.push(ahora);
	intentos.set(ip, recientes);
	if (intentos.size > 5000) intentos.clear();
	return recientes.length > MAX_POR_VENTANA;
}

export const actions: Actions = {
	registro: async ({ request, url, getClientAddress }) => {
		const f = await request.formData();
		const texto = (k: string) => String(f.get(k) ?? '').trim();
		const fuente = (FUENTES as readonly string[]).includes(texto('fuente'))
			? (texto('fuente') as Fuente)
			: 'formulario final';
		const no = (status: number, error: string) =>
			fail(status, { fuente, ok: false, error } satisfies RespuestaRegistro);

		const nombre = texto('nombre').slice(0, 80);
		const correo = texto('correo').toLowerCase().slice(0, 120);
		// Trampa para bots: el campo oculto viene lleno. Se le contesta como si nada.
		if (texto('email_address_check')) return { fuente, ok: true, nombre, bienvenida: 'duplicado' } satisfies RespuestaRegistro;

		const errNombre = validarNombre(nombre);
		if (errNombre) return no(400, errNombre);
		const errCorreo = validarCorreo(correo);
		if (errCorreo) return no(400, errCorreo);

		if (vistaPrevia) return { fuente, ok: true, nombre, bienvenida: 'vista previa' } satisfies RespuestaRegistro;
		if (demasiados(getClientAddress())) {
			return no(429, 'Recibimos muchos intentos seguidos. Espera unos minutos e inténtalo otra vez.');
		}

		try {
			const bienvenida = await registrar(
				{
					nombre,
					correo,
					fuente,
					utm: {
						utm_source: texto('utm_source').slice(0, 60),
						utm_medium: texto('utm_medium').slice(0, 60),
						utm_campaign: texto('utm_campaign').slice(0, 60)
					}
				},
				url.origin
			);
			return { fuente, ok: true, nombre, bienvenida } satisfies RespuestaRegistro;
		} catch (e) {
			console.error('[registro]', e);
			return no(502, 'No pudimos guardar tu registro. Inténtalo otra vez en un momento.');
		}
	}
};
