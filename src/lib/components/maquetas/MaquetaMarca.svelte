<script lang="ts">
	// Kit de marca de una cafetería ficticia
	const PALETA = ['#3D2B1F', '#C8754A', '#F6E7D2', '#9CAF88', '#F2C14E'];
	const POSTS = [
		{ fondo: '#C8754A', color: '#fff', grande: 'Nuevo', texto: 'latte de avena' },
		{ fondo: '#F6E7D2', color: '#3D2B1F', grande: '2×1', texto: 'los lunes' },
		{ fondo: '#3D2B1F', color: '#F2C14E', grande: 'Hola,', texto: 'abrimos a las 7' }
	];
</script>

<!-- Kit de marca: logo, letras, paleta que crece, posts y el prompt que lo generó -->
<div class="maqueta">
	<div class="board">
		<div class="tile t-logo"><div><b>Luna</b><small>CAFÉ DE ESPECIALIDAD</small></div></div>
		<div class="tile t-type"><b>Aa</b><small>Instrument Serif<br />Outfit</small></div>
		<div class="tile t-pal">
			{#each PALETA as color, i (color)}
				<div class="sw" style:--i={i} style:background={color}></div>
			{/each}
		</div>
		{#each POSTS as p (p.grande)}
			<div class="t-post" style:background={p.fondo} style:color={p.color}><em>{p.grande}</em>{p.texto}</div>
		{/each}
		<div class="prompt"><span>Crea el kit de marca de mi cafetería: cálida y artesanal</span><b>Generar</b></div>
	</div>
</div>

<style>
	.maqueta {
		position: absolute;
		inset: 0;
		background: var(--color-hueso);
		color: var(--color-tinta);
	}
	.board {
		position: absolute;
		inset: 18px;
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		grid-template-rows: auto auto 1fr auto;
		gap: 7px;
	}
	.tile {
		background: #fff;
		border-radius: 12px;
		padding: 10px;
		box-shadow: 0 10px 24px -16px rgba(23, 19, 43, 0.35);
	}
	.t-logo {
		grid-column: span 3;
		background: #3d2b1f;
		color: #f6e7d2;
		display: grid;
		place-items: center;
		text-align: center;
		min-height: 86px;
	}
	.t-logo b {
		font-family: var(--font-serif);
		font-style: italic;
		font-weight: 400;
		font-size: 32px;
		line-height: 1;
	}
	.t-logo small {
		display: block;
		font-size: 8px;
		letter-spacing: 0.28em;
		margin-top: 4px;
		opacity: 0.8;
	}
	.t-type {
		grid-column: span 3;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}
	.t-type b {
		font-family: var(--font-serif);
		font-size: 44px;
		line-height: 0.9;
		font-weight: 400;
	}
	.t-type small {
		font-size: 10px;
		color: var(--color-gris);
		line-height: 1.3;
	}
	.t-pal {
		grid-column: span 6;
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: 5px;
		padding: 7px;
	}
	.sw {
		border-radius: 7px;
		height: 34px;
		transform-origin: bottom;
		animation: rise 6s var(--ease-suave) infinite;
		animation-delay: calc(var(--i) * 0.12s);
	}
	@keyframes rise {
		0%,
		8% {
			transform: scaleY(0.2);
			opacity: 0;
		}
		18%,
		90% {
			transform: none;
			opacity: 1;
		}
		100% {
			opacity: 0;
		}
	}
	.t-post {
		grid-column: span 2;
		border-radius: 10px;
		padding: 8px;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		font-size: 10px;
		line-height: 1.15;
		font-weight: 600;
	}
	.t-post em {
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: 16px;
		display: block;
	}
	.prompt {
		grid-column: span 6;
		display: flex;
		gap: 8px;
		align-items: center;
		background: var(--color-tinta);
		color: #fff;
		border-radius: 11px;
		padding: 7px 7px 7px 11px;
		font-size: 11px;
	}
	.prompt span {
		flex: 1;
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
	}
	.prompt span::after {
		content: '|';
		animation: blink 1s infinite;
		margin-left: 2px;
	}
	@keyframes blink {
		50% {
			opacity: 0.3;
		}
	}
	.prompt b {
		background: var(--color-lima);
		color: var(--color-tinta);
		border-radius: 6px;
		padding: 4px 8px;
		font-size: 11px;
		font-weight: 600;
		flex: none;
	}
</style>
