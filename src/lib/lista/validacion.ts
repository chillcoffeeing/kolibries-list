// Reglas del formulario de la lista, iguales en el navegador y en el servidor.

export const FUENTES = ['popup', 'formulario final'] as const;
export type Fuente = (typeof FUENTES)[number];

/** Lo que devuelve la acción ?/registro (ver src/routes/+page.server.ts). */
export type RespuestaRegistro =
	| { fuente: Fuente; ok: true; nombre: string; bienvenida: 'enviada' | 'duplicado' | 'pendiente' | 'vista previa' }
	| { fuente: Fuente; ok: false; error: string };

export const MENSAJES = {
	nombre: 'Escribe tu nombre para saber cómo llamarte.',
	correo: 'Revisa tu correo: parece que le falta algo.',
	conexion: 'No pudimos guardar tu registro. Revisa tu conexión e inténtalo otra vez.'
};

export const validarNombre = (nombre: string) => (nombre.trim() ? null : MENSAJES.nombre);

// Sin espacios, con @ y dominio; tampoco puede empezar con = + - (fórmulas en una hoja exportada)
export const validarCorreo = (correo: string) =>
	/^[^\s@=+\-][^\s@]*@[^\s@]+\.[^\s@]{2,}$/.test(correo.trim()) ? null : MENSAJES.correo;
