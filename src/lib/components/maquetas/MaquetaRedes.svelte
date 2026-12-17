<script lang="ts">
	type Post = { tipo: 'Reel' | 'Carrusel' | 'Historias'; nuevo?: boolean };
	// Dos semanas de enero; los "nuevo" caen al calendario una y otra vez
	const DIAS: [number, Post?][] = [
		[5, { tipo: 'Reel' }],
		[6],
		[7, { tipo: 'Carrusel' }],
		[8, { tipo: 'Reel' }],
		[9, { tipo: 'Historias' }],
		[10, { tipo: 'Reel', nuevo: true }],
		[11],
		[12, { tipo: 'Reel' }],
		[13],
		[14, { tipo: 'Carrusel', nuevo: true }],
		[15, { tipo: 'Historias' }],
		[16, { tipo: 'Reel', nuevo: true }],
		[17],
		[18]
	];
	const COLOR = { Reel: 'p-r', Carrusel: 'p-c', Historias: 'p-h' } as const;
</script>

<!-- Redes en automático: calendario que se llena solo y respuesta automática por DM -->
<div class="maqueta">
	<div class="cal">
		<div class="cal-top"><b>Enero</b><span>Publicando solo</span></div>
		<div class="days">
			{#each DIAS as [dia, post] (dia)}
				<div class="day">
					<small>{dia}</small>
					{#if post}<div class={['post', COLOR[post.tipo], { new: post.nuevo }]}>{post.tipo}</div>{/if}
				</div>
			{/each}
		</div>
	</div>
	<div class="dm">
		<div class="c"><i></i><span><b>@ana.crea</b> comentó WEB</span></div>
		<div class="r"><span class="auto">RESPUESTA AUTOMÁTICA</span><br />¡Hola, Ana! Te mandé el prompt por DM.</div>
	</div>
</div>

<style>
	.maqueta {
		position: absolute;
		inset: 0;
		background: var(--color-hielo);
		color: var(--color-tinta);
	}
	.cal {
		position: absolute;
		left: 16px;
		right: 16px;
		top: 22px;
		background: #fff;
		border-radius: 16px;
		box-shadow: var(--shadow-suave);
		padding: 12px;
	}
	.cal-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 9px;
	}
	.cal-top b {
		font-size: 15px;
		font-weight: 600;
	}
	.cal-top span {
		font-size: 11px;
		background: #e3f7d6;
		color: #245c12;
		padding: 3px 9px;
		border-radius: 999px;
		display: inline-flex;
		align-items: center;
		gap: 5px;
	}
	.cal-top span::before {
		content: '';
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: #3b9c1c;
		animation: blink 1.6s infinite;
	}
	@keyframes blink {
		50% {
			opacity: 0.3;
		}
	}
	.days {
		display: grid;
		grid-template-columns: repeat(7, minmax(0, 1fr));
		gap: 4px;
	}
	.day {
		background: var(--color-hueso);
		border-radius: 6px;
		min-height: 44px;
		padding: 4px;
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	.day small {
		font-size: 9px;
		color: var(--color-gris);
	}
	.post {
		font-size: 8.5px;
		font-weight: 600;
		border-radius: 4px;
		padding: 2px 3px;
		line-height: 1.15;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.p-r {
		background: var(--color-azul);
		color: #fff;
	}
	.p-c {
		background: var(--color-lima);
		color: var(--color-tinta);
	}
	.p-h {
		background: var(--color-tinta);
		color: #fff;
	}
	.post.new {
		animation: drop 6s var(--ease-suave) infinite;
	}
	@keyframes drop {
		0%,
		15% {
			opacity: 0;
			transform: translateY(-8px);
		}
		25%,
		90% {
			opacity: 1;
			transform: none;
		}
		100% {
			opacity: 0;
		}
	}
	.dm {
		position: absolute;
		right: 16px;
		bottom: 16px;
		width: min(230px, 72%);
		background: #fff;
		border-radius: 16px;
		box-shadow: 0 24px 50px -20px rgba(23, 19, 43, 0.45);
		padding: 12px;
		font-size: 12px;
		display: grid;
		gap: 7px;
		animation: floaty 5s ease-in-out infinite;
	}
	.c {
		display: flex;
		gap: 7px;
		align-items: center;
	}
	.c i {
		width: 22px;
		height: 22px;
		border-radius: 50%;
		background: var(--color-salmon);
		flex: none;
	}
	.r {
		background: var(--color-hielo);
		border-radius: 10px 10px 10px 3px;
		padding: 7px 9px;
	}
	.auto {
		font-size: 10px;
		color: var(--color-azul);
		font-weight: 600;
		letter-spacing: 0.04em;
	}
	@keyframes floaty {
		50% {
			transform: translateY(-6px);
		}
	}
</style>
