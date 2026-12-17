<script lang="ts">
	import { scroll } from 'motion';
	import { rv } from '#lib/animaciones/revelar.ts';
	import { HERMANAS, HISTORIA } from '#lib/contenido.ts';

	// La frase se parte en palabras; cada una se "enciende" (gris → tinta) según el avance del scroll.
	const partir = (t: string) => t.split(/\s+/).filter(Boolean);
	const antes = partir(HISTORIA.antes);
	const mano = partir(HISTORIA.mano);
	const despues = partir(HISTORIA.despues);

	let encendidas = $state(0);
	const total = antes.length + mano.length + despues.length;

	// 0 cuando el borde de arriba de la frase cruza el 85 % de la pantalla; 1 cuando su borde de
	// abajo cruza el 55 %. Con movimiento reducido, toda encendida.
	function encender(el: HTMLElement) {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
			encendidas = total;
			return;
		}
		return scroll((p: number) => (encendidas = Math.round(p * total)), {
			target: el,
			offset: [
				[0, 0.85],
				[1, 0.55]
			]
		});
	}
</script>

{#snippet palabras(lista: string[], desde: number)}
	{#each lista as palabra, i (i)}{#if i > 0}{' '}{/if}<span class={['w', { on: desde + i < encendidas }]}
			>{palabra}</span
		>{/each}
{/snippet}

<!-- 4 · Nuestra historia -->
<section class="sec pt-0 text-center" id="historia">
	<div class="wrap">
		<p class="eyebrow" {...rv()}>A nosotras también nos pasó</p>
		<h2
			class="mx-auto max-w-[1080px] text-[clamp(28px,4.4vw,56px)] leading-[1.18] font-medium tracking-[-.03em]"
			{@attach encender}
		>
			{@render palabras(antes, 0)}
			<span class="mano">{@render palabras(mano, antes.length)}</span>{@render palabras(
				despues,
				antes.length + mano.length
			)}
		</h2>
		<p class="lead mx-auto mt-8" {...rv()}>
			Aprendimos a trabajar con IA y armamos máquinas que hacen gran parte del trabajo. Todavía estamos
			en el proceso, y eso es lo que queremos compartir: te ayudamos a reinventarte con la IA mientras
			lo hacemos nosotras. Reinventados es ese camino, y lo recorremos contigo.
		</p>
		<div class="mt-7.5 flex flex-wrap justify-center gap-2.5" {...rv()}>
			{#each HERMANAS as h (h)}
				<span class="rounded-full border border-linea bg-blanco px-4 py-2 text-[15px]">{h}</span>
			{/each}
		</div>
	</div>
</section>

<style>
	:global(.js) .w {
		color: #bfc1c6;
		transition: color 0.4s;
	}
	:global(.js) .w.on {
		color: var(--color-tinta);
	}
	:global(.js) .mano .w.on {
		color: var(--color-azul);
	}
</style>
