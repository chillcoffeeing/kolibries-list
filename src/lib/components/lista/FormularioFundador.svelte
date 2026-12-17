<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import { INSTAGRAM } from '#lib/contenido.ts';
	import {
		MENSAJES,
		validarCorreo,
		validarNombre,
		type Fuente,
		type RespuestaRegistro
	} from '#lib/lista/validacion.ts';
	import BotonPop from '../ui/BotonPop.svelte';

	type Props = {
		/** dónde está el formulario (se guarda en el contacto de Resend) */
		fuente: Fuente;
		/** sin Resend configurado: no guarda nada y lo avisa */
		vistaPrevia: boolean;
	};
	let { fuente, vistaPrevia }: Props = $props();
	// Pequeñas diferencias heredadas del original: en el popup el título del "¡Listo!" toma el
	// tamaño del título del popup; en la tarjeta del cierre las notas van a 13 px y el éxito a 16 px.
	const enCierre = $derived(fuente === 'formulario final');

	let campoNombre = $state<HTMLInputElement>();
	let campoCorreo = $state<HTMLInputElement>();
	let error = $state('');
	let invalido = $state({ nombre: false, correo: false });
	let enviando = $state(false);
	let exito = $state<Extract<RespuestaRegistro, { ok: true }> | null>(null);

	// Sin JavaScript, el formulario se envía normal y la respuesta llega en page.form
	const respuesta = $derived.by(() => {
		const f = page.form as RespuestaRegistro | null | undefined;
		return f?.fuente === fuente ? f : null;
	});
	const listo = $derived(exito ?? (respuesta?.ok ? respuesta : null));
	const mensajeError = $derived(error || (respuesta && !respuesta.ok ? respuesta.error : ''));

	// UTM del enlace (instagram, tiktok…): viajan ocultos con el registro
	const utm = $derived(
		(['utm_source', 'utm_medium', 'utm_campaign'] as const).map((k) => [k, page.url.searchParams.get(k) ?? ''])
	);

	/** El popup enfoca el nombre al abrirse (si aún no se registró). */
	export function enfocar() {
		if (!listo) setTimeout(() => campoNombre?.focus(), 60);
	}
</script>

<div class="wl">
	{#if listo}
		<div class={['ok', enCierre ? 'en-cierre' : 'en-popup']} aria-live="polite">
			<div class="tick">
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
					><path d="M5 12.5l4.5 4.5L19 7.5" /></svg
				>
			</div>
			<h3>{listo.nombre ? `¡Listo, ${listo.nombre}! Ya eres fundador.` : '¡Listo! Ya eres fundador.'}</h3>
			<p>
				{#if listo.bienvenida === 'enviada'}
					Revisa tu correo: te acabamos de mandar la bienvenida. Cuando abramos, te escribimos primero a ti.
				{:else}
					Ya estás en la lista de fundadores. Cuando abramos, te escribimos primero a ti.
				{/if}
			</p>
			<p class="m-0">
				Mientras tanto, acompáñanos en <a class="ig" href={INSTAGRAM.url} target="_blank" rel="noopener">{INSTAGRAM.usuario}</a>.
			</p>
		</div>
	{:else}
		<form
			method="POST"
			action="?/registro"
			novalidate
			class={{ 'en-cierre': enCierre }}
			use:enhance={({ formData, cancel }) => {
				error = '';
				const nombre = String(formData.get('nombre') ?? '').trim();
				const correo = String(formData.get('correo') ?? '').trim();
				const errNombre = validarNombre(nombre);
				const errCorreo = validarCorreo(correo);
				invalido = { nombre: !!errNombre, correo: !!errCorreo };
				if (errNombre || errCorreo) {
					cancel();
					error = (errNombre ?? errCorreo)!;
					(errNombre ? campoNombre : campoCorreo)?.focus();
					return;
				}
				if (formData.get('email_address_check')) return cancel(); // trampa para bots
				if (vistaPrevia) {
					cancel();
					exito = { fuente, ok: true, nombre, bienvenida: 'vista previa' };
					return;
				}
				enviando = true;
				return async ({ result }) => {
					enviando = false;
					if (result.type === 'success' && (result.data as RespuestaRegistro)?.ok) {
						exito = result.data as Extract<RespuestaRegistro, { ok: true }>;
					} else if (result.type === 'failure') {
						error = (result.data as Extract<RespuestaRegistro, { ok: false }>)?.error ?? MENSAJES.conexion;
					} else {
						error = MENSAJES.conexion;
					}
				};
			}}
		>
			<input type="hidden" name="fuente" value={fuente} />
			{#each utm as [k, v] (k)}<input type="hidden" name={k} value={v} />{/each}

			<label class="field">
				<span>Tu nombre</span>
				<input
					bind:this={campoNombre}
					name="nombre"
					autocomplete="given-name"
					required
					maxlength="80"
					placeholder="¿Cómo te llamas?"
					aria-invalid={invalido.nombre}
				/>
			</label>
			<label class="field">
				<span>Tu correo</span>
				<input
					bind:this={campoCorreo}
					name="correo"
					type="email"
					autocomplete="email"
					inputmode="email"
					required
					maxlength="120"
					placeholder="tucorreo@ejemplo.com"
					aria-invalid={invalido.correo}
				/>
			</label>
			<div class="hp" aria-hidden="true"><input name="email_address_check" tabindex="-1" autocomplete="off" /></div>
			<BotonPop type="submit" tamano="big" class="mt-2" disabled={enviando}>¡Sí, quiero ser fundador!</BotonPop>
			<p class="f-err" role="alert">{mensajeError}</p>
			<p class="f-foot">Gratis. Solo te escribimos sobre Reinventados Lab y te das de baja cuando quieras.</p>
			{#if vistaPrevia}
				<p class="f-demo">Vista previa: el formulario aún no está conectado, aquí no se guardan registros.</p>
			{/if}
		</form>
	{/if}
</div>

<style>
	.field {
		display: block;
		margin-bottom: 14px;
		border: 0;
		text-align: left;
	}
	.field > span {
		display: block;
		font-size: 14px;
		font-weight: 500;
		margin-bottom: 6px;
		color: var(--color-tinta);
	}
	.field input {
		display: block;
		width: 100%;
		min-height: 52px;
		padding: 12px 16px;
		border: 1px solid var(--color-linea);
		border-radius: 10px;
		background: var(--color-hueso);
		color: var(--color-tinta);
		font-size: 16px;
		transition:
			border-color 0.25s,
			background 0.25s;
	}
	.field input::placeholder {
		color: var(--color-gris2);
	}
	.field input:focus {
		outline: none;
		border-color: var(--color-azul);
		background: #fff;
		box-shadow: 0 0 0 3px rgba(89, 67, 255, 0.15);
	}
	.field input[aria-invalid='true'] {
		border-color: var(--color-error);
	}
	.hp {
		position: absolute !important;
		left: -9999px;
		width: 1px;
		height: 1px;
		overflow: hidden;
	}
	.f-err {
		color: var(--color-error);
		font-size: 14px;
		margin-top: 10px;
		text-align: left;
	}
	.f-err:empty {
		display: none;
	}
	.f-foot {
		font-size: 13px;
		color: var(--color-gris);
		margin-top: 12px;
		text-align: center;
	}
	.f-demo {
		font-size: 12px;
		color: var(--color-gris);
		text-align: center;
		margin-top: 6px;
	}
	/* En la tarjeta del cierre: notas a 13 px con 12 px de aire */
	.en-cierre .f-err {
		margin-top: 12px;
	}
	.en-cierre .f-demo {
		font-size: 13px;
		margin-top: 12px;
	}

	.ok {
		text-align: center;
		padding: 10px 0 4px;
	}
	.tick {
		width: 64px;
		height: 64px;
		border-radius: 18px;
		background: var(--color-lima);
		display: grid;
		place-items: center;
		margin: 4px auto 18px;
	}
	.tick svg {
		width: 30px;
		height: 30px;
	}
	.ok h3 {
		font-size: 26px;
		color: var(--color-tinta);
	}
	.ok p {
		color: var(--color-gris);
		margin: 10px 0 18px;
	}
	.ok p.m-0 {
		margin: 0;
	}
	.en-popup h3 {
		font-size: clamp(26px, 3vw, 32px);
		line-height: 1.1;
		margin: 16px 0 8px;
	}
	.ok.en-cierre p {
		font-size: 16px;
	}
	.ig {
		color: var(--color-azul);
		border-bottom: 1px solid currentColor;
		font-weight: 500;
	}
</style>
