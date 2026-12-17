import { animate, inView } from 'motion';
import { createAttachmentKey } from 'svelte/attachments';

/** Curva del kit (--ease-suave). */
export const EASE_SUAVE = [0.22, 0.8, 0.24, 1] as const;

const reducido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Revela el elemento al entrar en pantalla: sube 26 px y aparece en 0,9 s.
 * Se usa con spread para que `data-rv` salga en el HTML del servidor (así arranca oculto, sin
 * parpadeo; ver app.css) y la animación se enganche al hidratar:
 *
 *   <h2 {...rv(0.1)}>…</h2>           retraso de 0,1 s
 *   <BotonPop {...rv(0.2, true)} />   solo opacidad (el transform es el salto del botón)
 */
export function rv(retraso = 0, soloOpacidad = false) {
	return {
		'data-rv': soloOpacidad ? 'opacidad' : '',
		[createAttachmentKey()]: (el: Element) => {
			if (reducido()) return;
			const parar = inView(
				el,
				() => {
					parar();
					animate(
						el,
						soloOpacidad
							? { opacity: [0, 1] }
							: { opacity: [0, 1], transform: ['translateY(26px)', 'none'] },
						{ duration: 0.9, delay: retraso, ease: EASE_SUAVE }
					);
				},
				{ amount: 0.12, margin: '0px 0px -40px 0px' }
			);
			return parar;
		}
	};
}
