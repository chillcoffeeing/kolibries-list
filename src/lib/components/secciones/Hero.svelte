<script lang="ts">
	import { rv } from '#lib/animaciones/revelar.ts';
	import { visible } from '#lib/animaciones/visibilidad.ts';
	import { ui } from '#lib/estado/ui.svelte.ts';
	import BotonPop from '../ui/BotonPop.svelte';
	import LogoReinventados from '../ui/LogoReinventados.svelte';
	import PatronTriangulos from '../ui/PatronTriangulos.svelte';
</script>

<!-- 1 · Hero a pantalla completa -->
<section
	id="inicio"
	class="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-azul px-5 pt-24 pb-18 text-center text-blanco"
	{@attach visible((v) => (ui.enPantalla.inicio = v))}
>
	<PatronTriangulos opacidad={0.09} />

	<div class="relative mb-8.5 flex flex-col items-center gap-3 text-blanco" {...rv()}>
		<LogoReinventados class="block h-auto w-[clamp(170px,24vw,300px)]" />
		<span class="text-[13px] tracking-[.3em] text-blanco/60">BY KOLIBRIES</span>
	</div>
	<span class="tag-lima relative mb-7" {...rv(0.05)}>LISTA DE FUNDADORES</span>
	<h1 class="relative max-w-[1100px] leading-[.98]" {...rv(0.08)}>
		Reinvéntate en comunidad. <span class="mano block text-lima">Con la IA de tu lado.</span>
	</h1>
	<p class="relative mt-7 mb-9 text-[clamp(18px,1.8vw,22px)] text-blanco/85" {...rv(0.16)}>
		Clases cortas, acompañamiento real y máquinas de IA listas para usar.<br />Únete a la lista de
		fundadores y entra primero.
	</p>
	<BotonPop tamano="big" class="w-auto min-w-[min(100%,380px)]" onclick={ui.abrirModal} {...rv(0.24, true)}>
		¡Lo quiero! Guárdame un lugar
	</BotonPop>
	<p class="relative mt-4.5 text-[14px] text-blanco/62" {...rv(0.3)}>Gratis · Solo tu nombre y tu correo</p>
	<span class="raton" aria-hidden="true"></span>
</section>

<style>
	/* Ratón con rueda: invita a bajar */
	.raton {
		position: absolute;
		bottom: 24px;
		left: 50%;
		transform: translateX(-50%);
		width: 26px;
		height: 42px;
		border: 1.5px solid rgba(255, 255, 255, 0.35);
		border-radius: 14px;
	}
	.raton::after {
		content: '';
		position: absolute;
		left: 50%;
		top: 8px;
		width: 4px;
		height: 8px;
		border-radius: 2px;
		background: #fff;
		transform: translateX(-50%);
		animation: rueda 1.8s infinite;
	}
	@keyframes rueda {
		0% {
			opacity: 0;
			top: 6px;
		}
		30% {
			opacity: 1;
		}
		100% {
			opacity: 0;
			top: 22px;
		}
	}
</style>
