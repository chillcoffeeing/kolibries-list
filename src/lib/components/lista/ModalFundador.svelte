<script lang="ts">
	import { ui } from '#lib/estado/ui.svelte.ts';
	import FormularioFundador from './FormularioFundador.svelte';

	let { vistaPrevia }: { vistaPrevia: boolean } = $props();
	let formulario = $state<ReturnType<typeof FormularioFundador>>();

	// Siempre montado (oculto con `hidden`): si se registra y lo cierra, al reabrir sigue el "¡Listo!"
	$effect(() => {
		document.body.classList.toggle('bloqueado', ui.modalAbierto);
		if (ui.modalAbierto) formulario?.enfocar();
	});
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && ui.modalAbierto && ui.cerrarModal()} />

<!-- Popup del formulario: lo abren todos los CTA saltones -->
<div class="modal" role="dialog" aria-modal="true" aria-labelledby="m-title" hidden={!ui.modalAbierto}>
	<div class="fondo" onclick={ui.cerrarModal} aria-hidden="true"></div>
	<div class="tarjeta">
		<button type="button" class="cerrar" onclick={ui.cerrarModal} aria-label="Cerrar">
			<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"
				><path d="M4 4l8 8M12 4l-8 8" /></svg
			>
		</button>
		<span class="tag-lima">LISTA DE FUNDADORES</span>
		<h3 id="m-title" class="mt-4 mb-2 text-[clamp(26px,3vw,32px)] leading-[1.1]">
			Únete a los fundadores de <span class="mano">Reinventados Lab</span>
		</h3>
		<p class="mb-4.5 text-gris">Te avisamos primero cuando abramos y entras con tu precio de fundador.</p>
		<FormularioFundador bind:this={formulario} fuente="popup" {vistaPrevia} />
	</div>
</div>

<style>
	.modal {
		position: fixed;
		inset: 0;
		z-index: 100;
		display: grid;
		place-items: center;
		padding: 16px;
	}
	.fondo {
		position: absolute;
		inset: 0;
		background: rgba(23, 19, 43, 0.62);
		-webkit-backdrop-filter: blur(6px);
		backdrop-filter: blur(6px);
		animation: aparecer 0.3s;
	}
	.tarjeta {
		position: relative;
		background: #fff;
		color: var(--color-tinta);
		border-radius: 24px;
		padding: 28px 24px 24px;
		width: 100%;
		max-width: 440px;
		max-height: calc(100svh - 32px);
		overflow: auto;
		box-shadow: 0 40px 90px -30px rgba(0, 0, 0, 0.6);
		animation: entrar 0.45s var(--ease-suave);
	}
	.cerrar {
		position: absolute;
		right: 14px;
		top: 14px;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		background: var(--color-blanco);
		display: grid;
		place-items: center;
	}
	.cerrar svg {
		width: 16px;
		height: 16px;
	}
	@keyframes aparecer {
		from {
			opacity: 0;
		}
	}
	@keyframes entrar {
		from {
			opacity: 0;
			transform: translateY(24px) scale(0.96);
		}
	}
</style>
