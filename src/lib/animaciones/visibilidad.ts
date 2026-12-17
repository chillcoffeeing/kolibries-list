import { inView } from 'motion';

/**
 * Attachment: avisa si el elemento está (al menos un 5 %) en pantalla.
 *   <section {@attach visible((v) => (estado.inicio = v))}>
 */
export function visible(cambio: (enPantalla: boolean) => void, amount = 0.05) {
	return (el: Element) =>
		inView(
			el,
			() => {
				cambio(true);
				return () => cambio(false);
			},
			{ amount }
		);
}
