<script lang="ts">
	import { rv } from '#lib/animaciones/revelar.ts';
	import { DOLORES } from '#lib/contenido.ts';
</script>

<!-- 2 · Para quién es -->
<section class="sec" id="para-ti">
	<div class="wrap grid gap-11 lg:grid-cols-[4fr_7fr] lg:gap-20">
		<div>
			<p class="eyebrow" {...rv()}>Para quién es</p>
			<h2 {...rv(0.1)}>Si la IA te cambió el trabajo, <span class="mano">esto es para ti</span>.</h2>
		</div>
		<ul class="border-t border-linea">
			{#each DOLORES as [frase, resto] (frase)}
				<li
					class="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-4.5 border-b border-linea py-5.5 text-[clamp(19px,2vw,25px)] leading-[1.35] tracking-[-.02em]"
					{...rv()}
				>
					<i class="h-3 w-3 -translate-y-0.5 rounded-full bg-azul"></i>
					<div>{frase}<span class="text-gris">{resto}</span></div>
				</li>
			{/each}
		</ul>
	</div>
</section>
