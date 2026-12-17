<script lang="ts">
	/** Trama de triángulos del kit, en blanco. `desvanecer`: se apaga hacia abajo (sección de máquinas). */
	let { opacidad = 0.09, desvanecer = false }: { opacidad?: number; desvanecer?: boolean } = $props();
</script>

<div class={['patron', { desvanecer }]} style:opacity={opacidad} aria-hidden="true"></div>

<style>
	.patron {
		position: absolute;
		inset: 0;
		pointer-events: none;
		background:
			repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.5) 0 1px, transparent 1px 44px),
			repeating-linear-gradient(60deg, rgba(255, 255, 255, 0.5) 0 1px, transparent 1px 44px),
			repeating-linear-gradient(-60deg, rgba(255, 255, 255, 0.5) 0 1px, transparent 1px 44px);
	}
	.desvanecer {
		-webkit-mask-image: linear-gradient(180deg, #000 0%, rgba(0, 0, 0, 0.4) 60%, transparent 90%);
		mask-image: linear-gradient(180deg, #000 0%, rgba(0, 0, 0, 0.4) 60%, transparent 90%);
	}
</style>
