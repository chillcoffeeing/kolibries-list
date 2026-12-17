<script lang="ts">
	import { rv } from '#lib/animaciones/revelar.ts';
	import { BENEFICIOS, INCLUYE } from '#lib/contenido.ts';
	import { ui } from '#lib/estado/ui.svelte.ts';
	import BotonPop from '../ui/BotonPop.svelte';
	import Icono from '../ui/Icono.svelte';
</script>

<!-- 6 · Beneficios de la lista -->
<section class="sec" id="beneficios">
	<div class="wrap">
		<div class="mb-11 grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_auto]">
			<div>
				<span class="tag-lima mb-4.5" {...rv()}>SOLO PARA LA LISTA</span>
				<h2 {...rv(0.1)}>Los beneficios de estar en la <span class="mano">lista de espera</span>.</h2>
			</div>
			<BotonPop onclick={ui.abrirModal} {...rv(0.2, true)}>¡Quiero estos beneficios!</BotonPop>
		</div>

		<div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
			{#each BENEFICIOS as b, i (b.titulo)}
				{@const destacada = i === 0}
				<article
					class={[
						'relative overflow-hidden rounded-tarjeta border px-6.5 py-7.5 transition-[translate,box-shadow] duration-450 ease-suave hover:-translate-y-1 hover:shadow-suave',
						destacada ? 'border-azul bg-azul text-blanco' : 'border-linea bg-blanco'
					]}
					{...rv(i * 0.08)}
				>
					<span
						class={[
							'absolute top-4 right-5.5 text-[64px] leading-none font-semibold tracking-[-.05em]',
							destacada ? 'text-blanco/14' : 'text-hielo'
						]}>{String(i + 1).padStart(2, '0')}</span
					>
					<div
						class="relative mb-6.5 grid h-14 w-14 place-items-center rounded-[14px]"
						style:background={b.fondoIcono}
						style:color={b.colorIcono}
					>
						<Icono nombre={b.icono} class="h-6.5 w-6.5" />
					</div>
					<h3 class="relative mb-2.5">{b.titulo}</h3>
					<p class={['relative', destacada ? 'text-blanco/82' : 'text-gris']}>{b.texto}</p>
				</article>
			{/each}
		</div>

		<div class="mt-10 grid items-center gap-5.5 rounded-tarjeta bg-blanco p-6.5 lg:grid-cols-[minmax(0,1fr)_auto] lg:px-8 lg:py-7" {...rv()}>
			<div>
				<b class="text-[18px] font-medium">Lo que vas a encontrar en Reinventados Lab</b>
				<div class="mt-2.5 flex flex-wrap gap-2">
					{#each INCLUYE as c (c)}
						<span class="rounded-full bg-blanco px-3.25 py-1.5 text-[14px]">{c}</span>
					{/each}
				</div>
			</div>
		</div>
	</div>
</section>
