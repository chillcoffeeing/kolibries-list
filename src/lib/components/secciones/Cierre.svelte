<script lang="ts">
	import { rv } from '#lib/animaciones/revelar.ts';
	import { visible } from '#lib/animaciones/visibilidad.ts';
	import { ui } from '#lib/estado/ui.svelte.ts';
	import FormularioFundador from '../lista/FormularioFundador.svelte';

	let { vistaPrevia }: { vistaPrevia: boolean } = $props();
</script>

<!-- Cierre con el formulario a la vista -->
<section id="cierre" {@attach visible((v) => (ui.enPantalla.cierre = v))}>
	<div class="mx-3 rounded-panel bg-azul px-5.5 py-[110px] text-center text-blanco lg:px-10 lg:py-[150px]">
		<div class="mx-auto max-w-[860px]">
			<!-- Como se ve en el original una vez revelado (allí `.final p` y `.final .in` les ganan a
			     `.eyebrow`): etiqueta y párrafo a 18 px, hasta 860 px de ancho y pegados al título. -->
			<p class="eyebrow mx-auto my-0 max-w-[860px] text-[18px] text-blanco/72" {...rv()}>Lista de fundadores</p>
			<h2 class="text-[clamp(36px,5.6vw,72px)]" {...rv(0.1)}>
				Nos reinventamos una vez. <span class="mano text-lima">Ahora vamos contigo</span>.
			</h2>
			<p class="mx-auto my-0 max-w-[860px] text-[18px] text-blanco/86" {...rv(0.2)}>
				Deja tu nombre y tu correo. Te avisamos primero cuando abramos y disfrutas de ser fundador, con tu
				precio especial.
			</p>
			<div
				id="registro"
				class="mx-auto mt-8.5 w-full max-w-[460px] rounded-[22px] bg-blanco p-6 text-left text-tinta shadow-[0_30px_70px_-25px_rgba(0,0,0,.55)]"
				{...rv(0.3)}
			>
				<FormularioFundador fuente="formulario final" {vistaPrevia} />
			</div>
		</div>
	</div>
</section>
