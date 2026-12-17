<script lang="ts">
	import BotonFlotante from '#lib/components/lista/BotonFlotante.svelte';
	import ModalFundador from '#lib/components/lista/ModalFundador.svelte';
	import Beneficios from '#lib/components/secciones/Beneficios.svelte';
	import Cierre from '#lib/components/secciones/Cierre.svelte';
	import Hero from '#lib/components/secciones/Hero.svelte';
	import Historia from '#lib/components/secciones/Historia.svelte';
	import Maquinas from '#lib/components/secciones/Maquinas.svelte';
	import ParaQuien from '#lib/components/secciones/ParaQuien.svelte';
	import Pie from '#lib/components/secciones/Pie.svelte';
	import Preguntas from '#lib/components/secciones/Preguntas.svelte';
	import QueEncontraras from '#lib/components/secciones/QueEncontraras.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Lista de espera · Reinventados Lab</title>
	<meta
		name="description"
		content="Reinventados Lab by Kolibries abre muy pronto. Cursos cortos, máquinas de IA listas para usar y comunidad. Únete a la lista de fundadores y entra primero."
	/>
</svelte:head>

<main>
	<Hero />
	<ParaQuien />
	<QueEncontraras />
	<Historia />
	<Maquinas />
	<Beneficios />
	<Preguntas />
	<Cierre vistaPrevia={data.vistaPrevia} />
</main>

<ModalFundador vistaPrevia={data.vistaPrevia} />
<Pie />
<BotonFlotante />
