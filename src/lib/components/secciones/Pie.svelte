<script lang="ts">
	import { visible } from '#lib/animaciones/visibilidad.ts';
	import { CORREO_CONTACTO, INSTAGRAM, TIKTOK } from '#lib/contenido.ts';
	import { ui } from '#lib/estado/ui.svelte.ts';

	// static/fotos/logo.png es opcional: si existe, reemplaza al punto de color y al nombre
	let tieneLogo = $state(false);
</script>

<footer class="pt-16 pb-7.5" {@attach visible((v) => (ui.enPantalla.pie = v))}>
	<div class="wrap">
		<div class="flex flex-wrap items-start justify-between gap-7">
			<div>
				<a href="#inicio" class="flex items-center gap-2.5 text-[22px] font-semibold tracking-[-.03em] text-tinta">
					<img
						class={['h-[34px] w-auto', tieneLogo ? 'block' : 'hidden']}
						src="/fotos/logo.png"
						alt="Kolibries"
						onload={() => (tieneLogo = true)}
					/>
					{#if !tieneLogo}<span class="marca" aria-hidden="true"></span><span>Kolibries</span>{/if}
				</a>
				<p class="mt-3.5 max-w-[340px] text-gris">
					Te ayudamos a reinventarte en la era de la IA. Soluciones digitales para emprendedores.
				</p>
			</div>
			<div class="[&_a]:mb-2 [&_a]:block [&_a:hover]:text-azul">
				<a href={INSTAGRAM.url} target="_blank" rel="noopener">Instagram · {INSTAGRAM.usuario}</a>
				<a href={TIKTOK.url} target="_blank" rel="noopener">TikTok · {TIKTOK.usuario}</a>
				<a href="mailto:{CORREO_CONTACTO}">{CORREO_CONTACTO}</a>
			</div>
		</div>
		<div class="mt-12 border-t border-linea pt-6 text-[14px] text-gris">© 2026 Kolibries. Todos los derechos reservados.</div>
	</div>
</footer>

<style>
	/* Punto azul con su puntito lima: la marca cuando no hay logo */
	.marca {
		width: 26px;
		height: 26px;
		border-radius: 50%;
		background: var(--color-azul);
		position: relative;
		flex: none;
	}
	.marca::after {
		content: '';
		position: absolute;
		width: 9px;
		height: 9px;
		border-radius: 50%;
		background: var(--color-lima);
		right: -2px;
		top: -2px;
	}
</style>
