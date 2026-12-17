<script lang="ts">
	import type { Snippet } from 'svelte';
	import { rv } from '#lib/animaciones/revelar.ts';

	type Props = {
		nombre: string;
		titulo: string;
		texto: string;
		/** "Véndela: …" */
		venta: string;
		/** descripción de la maqueta para lectores de pantalla */
		etiqueta: string;
		retraso?: number;
		/** la maqueta animada (340 px de alto) */
		maqueta: Snippet;
	};
	let { nombre, titulo, texto, venta, etiqueta, retraso = 0, maqueta }: Props = $props();
</script>

<article class="flex flex-col overflow-hidden rounded-tarjeta bg-blanco text-tinta" {...rv(retraso)}>
	<div class="relative h-[340px] overflow-hidden" role="img" aria-label={etiqueta}>
		{@render maqueta()}
	</div>
	<div class="px-6 pt-6 pb-7">
		<!-- en el original, `.mq-txt p` le gana a `.mq-n`: el nombre sale gris y a 16 px -->
		<p class="mb-2 text-[16px] font-semibold tracking-[.08em] text-gris uppercase">{nombre}</p>
		<h3 class="mb-2.5 text-[clamp(22px,2.2vw,27px)]">{titulo}</h3>
		<p class="text-[16px] text-gris">{texto}</p>
		<span class="mt-4 inline-block rounded-full bg-lima px-3 py-1.25 text-[14px] font-medium text-tinta">{venta}</span>
	</div>
</article>
