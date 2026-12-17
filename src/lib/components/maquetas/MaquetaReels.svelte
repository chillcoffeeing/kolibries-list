<!-- Máquina 360: un reel que se edita solo (teléfono, pasos que se marcan y línea de tiempo) -->
<div class="maqueta">
	<div class="phone">
		<div class="face"></div>
		<div class="body"></div>
		<div class="hook">3 errores al vender por WhatsApp</div>
		<div class="cap">esto lo editó<br /><em>UNA MÁQUINA</em></div>
		<div class="prog"></div>
	</div>
	<div class="steps-card">
		<div class="t"><i></i>Máquina 360</div>
		<ul class="todo">
			{#each ['Transcribe el audio', 'Corta los silencios', 'Subtítulos con palabras clave', 'Gancho en pantalla', 'Zooms y música'] as paso, i (paso)}
				<li style:--i={i}>{paso}</li>
			{/each}
		</ul>
		<div class="export">Exportando reel 1080 × 1920<i></i></div>
	</div>
	<div class="tl" aria-hidden="true">
		<div class="tr v">{#each [3, 2, 4, 2] as f, i (i)}<b style:--f={f}></b>{/each}</div>
		<div class="tr s">{#each Array(6) as _, i (i)}<b style:--f={1}></b>{/each}</div>
		<div class="tr a"><b style:--f={1}></b></div>
		<div class="head"></div>
	</div>
</div>

<style>
	.maqueta {
		position: absolute;
		inset: 0;
		background: var(--color-tinta);
	}
	.phone {
		position: absolute;
		left: 24px;
		top: 18px;
		width: 134px;
		aspect-ratio: 9/16;
		border-radius: 22px;
		border: 5px solid #2e2850;
		overflow: hidden;
		background: radial-gradient(70% 45% at 50% 42%, #7a66ff 0%, #33287f 60%, #17132b 100%);
	}
	.face {
		position: absolute;
		left: 50%;
		top: 30%;
		width: 48%;
		aspect-ratio: 1;
		border-radius: 50%;
		transform: translateX(-50%);
		background: radial-gradient(circle at 40% 35%, #f2c7a8, #c98d6c);
	}
	.body {
		position: absolute;
		left: 50%;
		top: 58%;
		width: 86%;
		height: 50%;
		border-radius: 50% 50% 0 0;
		transform: translateX(-50%);
		background: linear-gradient(#eceae3, #cfccc2);
	}
	.hook {
		position: absolute;
		left: 7px;
		right: 7px;
		top: 10px;
		background: var(--color-azul);
		color: #fff;
		font-size: 10px;
		font-weight: 700;
		padding: 5px 6px;
		border-radius: 5px;
		line-height: 1.2;
		text-align: center;
	}
	.cap {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 20%;
		text-align: center;
		font-weight: 800;
		font-size: 12px;
		color: #fff;
		text-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);
		line-height: 1.5;
	}
	.cap em {
		font-style: normal;
		background: var(--color-lima);
		color: var(--color-tinta);
		padding: 1px 5px;
		border-radius: 4px;
		text-shadow: none;
		display: inline-block;
		animation: pop 2.4s var(--ease-suave) infinite;
	}
	@keyframes pop {
		0%,
		100% {
			transform: scale(1);
		}
		12% {
			transform: scale(1.14);
		}
		24% {
			transform: scale(1);
		}
	}
	.prog {
		position: absolute;
		left: 8px;
		right: 8px;
		bottom: 8px;
		height: 3px;
		border-radius: 3px;
		background: rgba(255, 255, 255, 0.25);
		overflow: hidden;
	}
	.prog::after,
	.export i::after {
		content: '';
		position: absolute;
		inset: 0;
		transform-origin: left;
		animation: play 8s linear infinite;
	}
	.prog::after {
		background: #fff;
	}
	@keyframes play {
		from {
			transform: scaleX(0);
		}
		to {
			transform: scaleX(1);
		}
	}
	.steps-card {
		position: absolute;
		right: 16px;
		top: 44px;
		width: min(205px, 52%);
		background: #fff;
		color: var(--color-tinta);
		border-radius: 16px;
		padding: 14px;
		box-shadow: 0 20px 40px -18px rgba(0, 0, 0, 0.6);
		font-size: 12px;
	}
	.t {
		display: flex;
		align-items: center;
		gap: 7px;
		font-weight: 600;
		margin-bottom: 9px;
	}
	.t i {
		width: 18px;
		height: 18px;
		border-radius: 6px;
		background: var(--color-lima);
	}
	.todo {
		list-style: none;
		display: grid;
		gap: 6px;
	}
	.todo li {
		display: flex;
		gap: 7px;
		align-items: center;
		opacity: 0.25;
		animation: stepon 8s infinite;
		animation-delay: calc(var(--i) * 0.9s);
	}
	.todo li::before {
		content: '';
		width: 14px;
		height: 14px;
		border-radius: 50%;
		flex: none;
		background: var(--color-azul)
			url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 6.2l2.3 2.3 4.7-5' fill='none' stroke='%23fff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")
			center/9px no-repeat;
	}
	@keyframes stepon {
		0%,
		5% {
			opacity: 0.25;
		}
		12%,
		92% {
			opacity: 1;
		}
		100% {
			opacity: 0.25;
		}
	}
	.export {
		margin-top: 10px;
		font-size: 11px;
		color: var(--color-gris);
	}
	.export i {
		display: block;
		position: relative;
		height: 5px;
		border-radius: 5px;
		background: var(--color-hielo);
		overflow: hidden;
		margin-top: 4px;
	}
	.export i::after {
		background: var(--color-azul);
		animation-timing-function: var(--ease-suave);
	}
	.tl {
		position: absolute;
		left: 16px;
		right: 16px;
		bottom: 12px;
		background: rgba(255, 255, 255, 0.06);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 12px;
		padding: 9px;
		display: grid;
		gap: 5px;
	}
	.tr {
		display: flex;
		gap: 3px;
		height: 10px;
	}
	.tr b {
		border-radius: 3px;
		flex: var(--f);
	}
	.v b {
		background: #9d8fff;
	}
	.s b {
		background: var(--color-lima);
	}
	.a b {
		background: rgba(255, 255, 255, 0.22);
	}
	.head {
		position: absolute;
		top: 5px;
		bottom: 5px;
		width: 2px;
		background: #fff;
		left: 9px;
		animation: scrub 8s linear infinite;
	}
	@keyframes scrub {
		from {
			left: 9px;
		}
		to {
			left: calc(100% - 11px);
		}
	}
</style>
