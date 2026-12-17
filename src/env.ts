import { defineEnvVars } from '@sveltejs/kit/env';

// Solo lo que la app lee. ORIGIN, PORT y ADDRESS_HEADER son del servidor de adapter-node (compose.yaml).
// Las tres son opcionales: sin clave, la página funciona en modo vista previa y no guarda nada.
const opcional = (validar?: (v: string) => string | null) => (valor: string | undefined) => {
	const v = valor?.trim();
	if (!v) return undefined;
	const error = validar?.(v);
	if (error) throw new Error(error);
	return v;
};

export const variables = defineEnvVars({
	RESEND_API_KEY: {
		description: 'Clave de Resend con acceso completo (contactos + envío). Vacía: modo vista previa.',
		schema: opcional((v) => (v.startsWith('re_') ? null : 'debe empezar con re_'))
	},
	RESEND_FROM: {
		description: 'Remitente con dominio verificado en Resend, p. ej. "Kolibries <hola@mail.bysensei.com>".',
		schema: opcional((v) => (/@[^\s@>]+\.[^\s@>]+>?$/.test(v) ? null : 'no parece un correo'))
	},
	RESEND_REPLY_TO: {
		description: 'Buzón que recibe las respuestas a la bienvenida, p. ej. hola@bysensei.com.',
		schema: opcional((v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? null : 'no parece un correo'))
	}
});
