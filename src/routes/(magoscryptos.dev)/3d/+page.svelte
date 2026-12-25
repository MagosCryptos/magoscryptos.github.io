<script>
	import { Canvas } from '@threlte/core';
	import { prefersReducedMotion } from 'svelte/motion';
	import { MATERIALS } from './materials.js';
	import Scene from './Scene.svelte';

	let gearMaterial = $state('Brass');
	let omegaMaterial = $state('Bone');
	let thickness = $state(1.2);
	let bevel = $state(0);
	let gap = $state(0);
	let flat = $state(true);
	let duration = $state(3.2);
	let loop = $state(false);
	let progress = $state(0);
	let playing = $state(!prefersReducedMotion.current);

	/** @type {Scene} */
	let scene;

	async function save() {
		const url = URL.createObjectURL(await scene.picture());
		const link = document.createElement('a');
		link.href = url;
		link.download = 'magos-cryptos-3d.png';
		link.click();
		URL.revokeObjectURL(url);
	}
</script>

<svelte:head>
	<title>3D — Magos Cryptos</title>
	<meta name="robots" content="noindex" />
</svelte:head>

{#snippet material(label, get, set)}
	<div class="flex items-center justify-between gap-4">
		<label for={label}>{label}</label>
		<select
			id={label}
			class="border-eigenweiss/40 bg-eigengrau w-[13rem] rounded py-1 text-[1.333rem]"
			bind:value={get, set}
		>
			{#each Object.keys(MATERIALS) as name (name)}
				<option>{name}</option>
			{/each}
		</select>
	</div>
{/snippet}

{#snippet slider(label, get, set, min, max, disabled = false)}
	<label class="flex items-center justify-between gap-4">
		{label}
		<input
			class="accent-eigenweiss w-[13rem] disabled:opacity-40"
			{disabled}
			type="range"
			{min}
			{max}
			step="0.01"
			bind:value={get, set}
		/>
	</label>
{/snippet}

{#snippet check(label, get, set)}
	<label class="flex cursor-pointer items-center justify-between gap-4">
		{label}
		<input
			type="checkbox"
			class="border-eigenweiss/40 text-eigenweiss size-5 cursor-pointer rounded bg-transparent"
			bind:checked={get, set}
		/>
	</label>
{/snippet}

<main class="font-openmono flex h-dvh text-[1.333rem] portrait:flex-col">
	<h1 class="sr-only">The Magos Cryptos logo in 3D</h1>

	<div class="min-h-0 min-w-0 flex-1 cursor-grab touch-none active:cursor-grabbing">
		<Canvas>
			<Scene
				bind:this={scene}
				bind:progress
				bind:playing
				{gearMaterial}
				{omegaMaterial}
				{thickness}
				{bevel}
				{gap}
				{duration}
				{flat}
				{loop}
			/>
		</Canvas>
	</div>

	<form
		class="flex flex-col justify-center gap-3 overflow-y-auto p-5 landscape:w-[25rem]"
		onsubmit={(event) => event.preventDefault()}
	>
		{@render material(
			'Gear',
			() => gearMaterial,
			(v) => (gearMaterial = v)
		)}
		{@render material(
			'Omega',
			() => omegaMaterial,
			(v) => (omegaMaterial = v)
		)}
		{@render slider(
			'Thickness',
			() => thickness,
			(v) => (thickness = v),
			0.1,
			4
		)}
		{@render slider(
			'Bevel',
			() => bevel,
			(v) => (bevel = v),
			0,
			0.2
		)}
		{@render slider(
			'Gap',
			() => gap,
			(v) => (gap = v),
			-4,
			4,
			flat
		)}
		{@render slider(
			'Seconds',
			() => duration,
			(v) => (duration = v),
			1,
			8
		)}
		{@render slider(
			'Timeline',
			() => progress,
			(v) => {
				playing = false;
				progress = v;
			},
			0,
			1
		)}
		{@render check(
			'Flat at rest',
			() => flat,
			(v) => (flat = v)
		)}
		{@render check(
			'Loop',
			() => loop,
			(v) => {
				loop = v;
				if (v) playing = true;
			}
		)}
		<button
			type="button"
			class="bg-eigenweiss text-eigengrau mt-2 cursor-pointer rounded py-1 hover:bg-white"
			onclick={() => scene.play()}
		>
			Show off
		</button>
		<div class="flex gap-4">
			<button
				type="button"
				class="border-eigenweiss/40 hover:border-eigenweiss flex-1 cursor-pointer rounded border py-1"
				onclick={() => scene.front()}
			>
				Face front
			</button>
			<button
				type="button"
				class="border-eigenweiss/40 hover:border-eigenweiss flex-1 cursor-pointer rounded border py-1"
				onclick={save}
			>
				Save PNG
			</button>
		</div>
	</form>
</main>
