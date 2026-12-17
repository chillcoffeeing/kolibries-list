<script lang="ts">
	import { ui } from '#lib/estado/ui.svelte.ts';
	import BotonPop from '../ui/BotonPop.svelte';

	const activo = $derived(ui.mostrarFab && !ui.modalAbierto);
</script>

<!-- Botón flotante (solo mobile): aparece al pasar el inicio y se esconde en el cierre y el pie -->
<div class={['fab', { show: ui.mostrarFab, oculto: ui.modalAbierto }]} aria-hidden={!activo}>
	<BotonPop
		class="min-h-[60px] w-full text-[17px] shadow-[0_5px_0_var(--color-neon-sombra),0_18px_40px_-10px_rgba(23,19,43,.55)]"
		tabindex={activo ? 0 : -1}
		onclick={ui.abrirModal}>Unirme como fundador</BotonPop
	>
</div>

<style>
	.fab {
		position: fixed;
		left: 50%;
		bottom: max(16px, env(safe-area-inset-bottom));
		z-index: 60;
		width: min(calc(100vw - 32px), 380px);
		transform: translate(-50%, 160%);
		opacity: 0;
		transition:
			transform 0.5s var(--ease-suave),
			opacity 0.4s;
		pointer-events: none;
	}
	.show {
		transform: translate(-50%, 0);
		opacity: 1;
		pointer-events: auto;
	}
	.show.oculto {
		opacity: 0;
		pointer-events: none;
	}
	/* Solo en mobile: en tablet y escritorio no se muestra */
	@media (min-width: 768px) {
		.fab {
			display: none;
		}
	}
</style>
