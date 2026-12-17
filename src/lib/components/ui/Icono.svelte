<script module lang="ts">
	export type NombreIcono = 'comunidad' | 'camino' | 'ia' | 'etiqueta' | 'entrar' | 'regalo' | 'ojo';
</script>

<script lang="ts">
	let { nombre, class: clase = '' }: { nombre: NombreIcono; class?: string } = $props();
</script>

<!-- Íconos de trazo del kit (viewBox 40×40). El tamaño lo pone quien lo usa. -->
<svg class={clase} viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
	{#if nombre === 'comunidad'}
		<circle cx="14" cy="20" r="8" /><circle cx="26" cy="20" r="8" />
	{:else if nombre === 'camino'}
		<path d="M6 32c6 0 6-8 12-8s6-8 12-8" /><circle cx="6" cy="32" r="2.5" /><circle cx="34" cy="16" r="2.5" /><path d="M28 8l6 0 0 6" />
	{:else if nombre === 'ia'}
		<circle cx="20" cy="20" r="5" /><path d="M20 5v5M20 30v5M5 20h5M30 20h5M9.4 9.4l3.5 3.5M27.1 27.1l3.5 3.5M9.4 30.6l3.5-3.5M27.1 12.9l3.5-3.5" />
	{:else if nombre === 'etiqueta'}
		<path d="M21 6H33v12L19 32a2.8 2.8 0 01-4 0L8 25a2.8 2.8 0 010-4z" /><circle cx="27" cy="12" r="2" />
	{:else if nombre === 'entrar'}
		<path d="M23 7h8a2 2 0 012 2v22a2 2 0 01-2 2h-8" /><path d="M7 20h18M19 14l6 6-6 6" />
	{:else if nombre === 'regalo'}
		<rect x="7" y="15" width="26" height="18" rx="3" /><path d="M5 11h30v4H5zM20 11v22M20 11c-3-5-9-5-9-1s9 1 9 1c3-5 9-5 9-1s-9 1-9 1" />
	{:else if nombre === 'ojo'}
		<path d="M4 20s6-10 16-10 16 10 16 10-6 10-16 10S4 20 4 20z" /><circle cx="20" cy="20" r="5" />
	{/if}
</svg>
