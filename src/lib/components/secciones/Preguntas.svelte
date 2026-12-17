<script lang="ts">
	import { rv } from '#lib/animaciones/revelar.ts';
	import { PREGUNTAS } from '#lib/contenido.ts';

	// Acordeón: una abierta a la vez; tocar la abierta la cierra
	let abierta = $state<number | null>(0);
</script>

<!-- 7 · Preguntas -->
<section class="sec pt-0" id="preguntas">
	<div class="wrap grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-20">
		<div>
			<p class="eyebrow" {...rv()}>Lo que nos preguntan</p>
			<h2 {...rv(0.1)}>Antes de <span class="mano">apuntarte</span>.</h2>
		</div>
		<div class="border-b border-linea" {...rv(0.15)}>
			{#each PREGUNTAS as q, i (q.p)}
				{@const abiertaEsta = abierta === i}
				<div class={['item', { open: abiertaEsta }]}>
					<button
						class="flex min-h-11 w-full items-center justify-between gap-5.5 border-t border-linea py-6 text-left text-[clamp(18px,1.8vw,21px)] font-medium tracking-[-.015em]"
						aria-expanded={abiertaEsta}
						onclick={() => (abierta = abiertaEsta ? null : i)}
					>
						{q.p}<span class="plus" aria-hidden="true"></span>
					</button>
					<div class="respuesta">
						<div class="overflow-hidden"><p class="max-w-[680px] pr-14 pb-6.5 text-gris">{q.r}</p></div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.plus {
		width: 40px;
		height: 40px;
		border-radius: 50%;
		background: var(--color-blanco);
		position: relative;
		flex: none;
		transition: background 0.3s;
	}
	.plus::before,
	.plus::after {
		content: '';
		position: absolute;
		left: 50%;
		top: 50%;
		width: 14px;
		height: 1.6px;
		background: var(--color-tinta);
		transform: translate(-50%, -50%);
		transition: transform 0.4s var(--ease-suave);
	}
	.plus::after {
		transform: translate(-50%, -50%) rotate(90deg);
	}
	.open .plus {
		background: var(--color-hielo);
	}
	.open .plus::after {
		transform: translate(-50%, -50%) rotate(0);
	}
	.respuesta {
		display: grid;
		grid-template-rows: 0fr;
		transition: grid-template-rows 0.45s var(--ease-suave);
	}
	.open .respuesta {
		grid-template-rows: 1fr;
	}
</style>
