<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import Flecha from './Flecha.svelte';

	type Props = HTMLButtonAttributes & {
		children: Snippet;
		/** big: ancho completo y más alto (formularios y CTA grandes) · sm: compacto */
		tamano?: 'big' | 'sm';
	};
	let { children, tamano, class: clase, type = 'button', ...resto }: Props = $props();
</script>

<!-- CTA saltón del kit: estilos en app.css (.btn-pop); `class` ajusta cada uso con utilidades -->
<button {type} class={['btn-pop', tamano, clase]} {...resto}>
	<span>{@render children()}</span>
	<span class="flecha"><Flecha /></span>
</button>
