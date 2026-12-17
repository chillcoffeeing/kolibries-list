<script lang="ts">
	import { rv } from '#lib/animaciones/revelar.ts';
	import { PILARES } from '#lib/contenido.ts';
	import Icono from '../ui/Icono.svelte';
</script>

<!-- 3 · Qué vas a encontrar -->
<section class="sec pt-0" id="que-es">
	<div class="wrap">
		<div class="sec-head">
			<p class="eyebrow" {...rv()}>Qué vas a encontrar</p>
			<h2 {...rv(0.1)}>Una comunidad, un proceso y la IA como <span class="mano">tu herramienta</span>.</h2>
		</div>
		<div class="grid gap-4 md:grid-cols-3">
			{#each PILARES as p, i (p.titulo)}
				{@const destacada = i === 0}
				<article
					class={[
						'rounded-tarjeta px-6.5 py-7.5 transition-[translate] duration-450 ease-suave hover:-translate-y-1',
						destacada ? 'bg-azul text-blanco' : 'bg-blanco'
					]}
					{...rv(i * 0.1)}
				>
					<div class="mb-6.5 flex items-start justify-between">
						<div
							class="grid h-15 w-15 place-items-center rounded-2xl"
							style:background={p.fondoIcono}
							style:color={p.colorIcono}
						>
							<Icono nombre={p.icono} class="h-7 w-7" />
						</div>
						<span
							class={[
								'rounded-full px-2.75 py-1.25 text-[12px] font-semibold tracking-[.12em] uppercase',
								destacada ? 'bg-blanco/16 text-blanco' : 'bg-hielo text-azul'
							]}>{p.etiqueta}</span
						>
					</div>
					<h3 class="mb-2.5 text-[clamp(26px,2.6vw,32px)]">{p.titulo}</h3>
					<p class={destacada ? 'text-blanco/85' : 'text-gris'}>{p.texto}</p>
				</article>
			{/each}
		</div>
	</div>
</section>
