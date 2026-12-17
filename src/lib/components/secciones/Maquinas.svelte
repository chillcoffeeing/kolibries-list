<script lang="ts">
	import { rv } from '#lib/animaciones/revelar.ts';
	import { OTRAS_MAQUINAS } from '#lib/contenido.ts';
	import { ui } from '#lib/estado/ui.svelte.ts';
	import MaquetaMarca from '../maquetas/MaquetaMarca.svelte';
	import MaquetaRedes from '../maquetas/MaquetaRedes.svelte';
	import MaquetaReels from '../maquetas/MaquetaReels.svelte';
	import TarjetaMaquina from '../maquetas/TarjetaMaquina.svelte';
	import BotonPop from '../ui/BotonPop.svelte';
	import PatronTriangulos from '../ui/PatronTriangulos.svelte';
</script>

<!-- 5 · Las máquinas -->
<div class="px-3">
	<section
		class="sec relative overflow-hidden rounded-panel bg-[linear-gradient(180deg,var(--color-azul)_0%,var(--color-tinta)_72%)] text-blanco"
		id="maquinas"
	>
		<PatronTriangulos opacidad={0.1} desvanecer />
		<div class="wrap relative">
			<div class="sec-head">
				<p class="eyebrow text-blanco/75" {...rv()}>La herramienta</p>
				<h2 {...rv(0.1)}>Las máquinas hacen el trabajo pesado. <span class="mano text-lima">Tú avanzas</span>.</h2>
				<p class="lead mt-5 text-blanco/88" {...rv(0.2)}>
					No son un prompt que le pegas a Claude. Son máquinas pensadas para que tu tiempo se vaya en crear
					y no en aprender a usar la IA. Las usas para tu negocio o las vendes como servicio.
				</p>
			</div>

			<div class="mt-12 grid gap-4 lg:grid-cols-3">
				<TarjetaMaquina
					nombre="Máquina 360"
					titulo="Grabas y la máquina edita tu reel"
					texto="Subtítulos con tus palabras clave, cortes, gancho y música, con el estilo de tu marca. Se acabaron los videos guardados en la galería."
					venta="Véndela: packs de reels editados"
					etiqueta="Ejemplo: la Máquina 360 editando un reel"
				>
					{#snippet maqueta()}<MaquetaReels />{/snippet}
				</TarjetaMaquina>
				<TarjetaMaquina
					nombre="Redes en automático"
					titulo="Tus redes publican y responden solas"
					texto="Armas el calendario del mes, la máquina publica lo que tú apruebas y responde por DM a quien comenta tu palabra clave."
					venta="Véndela: manejo de redes para clientes"
					etiqueta="Ejemplo: calendario de redes programado y respuesta automática"
					retraso={0.1}
				>
					{#snippet maqueta()}<MaquetaRedes />{/snippet}
				</TarjetaMaquina>
				<TarjetaMaquina
					nombre="Kit de marca"
					titulo="Tu marca completa en una tarde"
					texto="Colores, letras, logo y plantillas para tus posts, todo a partir de lo que vendes y a quién le vendes."
					venta="Véndela: kits de marca para negocios"
					etiqueta="Ejemplo: kit de marca generado para una cafetería ficticia"
					retraso={0.2}
				>
					{#snippet maqueta()}<MaquetaMarca />{/snippet}
				</TarjetaMaquina>
			</div>

			<div
				class="mt-4 grid items-center gap-5.5 rounded-tarjeta border border-dashed border-blanco/22 p-6.5 lg:grid-cols-[auto_minmax(0,320px)_minmax(0,1fr)] lg:gap-9 lg:p-8"
				{...rv()}
			>
				<div class="text-[clamp(64px,8vw,104px)] leading-[.85] font-semibold tracking-[-.05em] text-lima">+15</div>
				<div>
					<h3 class="mb-1.5">Y vienen más de 15 máquinas</h3>
					<p class="text-[16px] text-blanco/70">Cada curso trae la suya, y las vamos sumando.</p>
				</div>
				<div class="flex flex-wrap gap-2">
					{#each OTRAS_MAQUINAS as m (m)}
						<span class="rounded-full border border-blanco/10 bg-blanco/7 px-3.25 py-1.5 text-[14px]">{m}</span>
					{/each}
				</div>
			</div>
			<div class="mt-10 flex flex-col items-center gap-3.5" {...rv()}>
				<BotonPop tamano="big" class="w-auto min-w-[min(100%,360px)]" onclick={ui.abrirModal}>¡Quiero mis máquinas!</BotonPop>
				<p class="m-0 text-[12px] text-gris2">Los mockups son ilustrativos.</p>
			</div>
		</div>
	</section>
</div>
