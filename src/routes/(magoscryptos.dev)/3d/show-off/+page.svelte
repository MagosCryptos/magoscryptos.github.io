<script>
	import { prefersReducedMotion } from 'svelte/motion';
	import Bench from '../Bench.svelte';
	import Check from '../Check.svelte';
	import Material from '../Material.svelte';
	import Slider from '../Slider.svelte';
	import Scene from './Scene.svelte';

	let gearMaterial = $state('Iron');
	let omegaMaterial = $state('Bone');
	let thickness = $state(1);
	let bevel = $state(0);
	let gap = $state(0);
	let flat = $state(true);
	let duration = $state(1);
	let perspective = $state(60);
	let pull = $state(1.8);
	let together = $state(true);
	let gearRoll = $state(0.5);
	let gearTumble = $state(0.5);
	let gearTwist = $state(0.5);
	let omegaTumble = $state(1);
	let omegaTwist = $state(1);
	let loop = $state(false);
	let progress = $state(0);
	let playing = $state(!prefersReducedMotion.current);

	/** @type {Scene} */
	let logo;

	/** @param {number} to */
	function scrub(to) {
		playing = false;
		progress = to;
	}

	/** @param {boolean} on */
	function repeat(on) {
		loop = on;
		if (on) playing = true;
	}

	async function save() {
		const url = URL.createObjectURL(await logo.picture());
		const link = document.createElement('a');
		link.href = url;
		link.download = 'magos-cryptos-3d.png';
		link.click();
		URL.revokeObjectURL(url);
	}
</script>

<Bench title="Show off" heading="The Magos Cryptos logo in 3D">
	{#snippet scene()}
		<Scene
			bind:this={logo}
			bind:progress
			bind:playing
			{gearMaterial}
			{omegaMaterial}
			{thickness}
			{bevel}
			{gap}
			{duration}
			{perspective}
			{pull}
			{together}
			{gearRoll}
			{gearTumble}
			{gearTwist}
			{omegaTumble}
			{omegaTwist}
			{flat}
			{loop}
		/>
	{/snippet}

	<Material label="Gear" bind:value={gearMaterial} />
	<Material label="Omega" bind:value={omegaMaterial} />
	<Slider label="Thickness" bind:value={thickness} min={0.1} max={4} />
	<Slider label="Bevel" bind:value={bevel} min={0} max={0.2} />
	<Slider label="Gap" bind:value={gap} min={-4} max={4} disabled={flat} />
	<Slider label="Seconds" bind:value={duration} min={0.4} max={8} />
	<Slider label="Perspective" bind:value={perspective} min={5} max={70} step={1} />
	<Slider label="Swing" bind:value={pull} min={0} max={3} step={0.1} />
	<Slider label="Gear roll" bind:value={gearRoll} min={0} max={4} step={0.25} />
	<Slider label="Gear tumble" bind:value={gearTumble} min={0} max={4} step={0.5} />
	<Slider label="Gear twist" bind:value={gearTwist} min={0} max={4} step={0.5} />
	<Slider label="Omega tumble" bind:value={omegaTumble} min={0} max={4} step={1} />
	<Slider label="Omega twist" bind:value={omegaTwist} min={0} max={4} step={0.5} />
	<Slider label="Timeline" bind:value={() => progress, scrub} min={0} max={1} />
	<Check label="Shared easing" bind:checked={together} />
	<Check label="Flat at rest" bind:checked={flat} />
	<Check label="Loop" bind:checked={() => loop, repeat} />
	<button
		type="button"
		class="bg-eigenweiss text-eigengrau mt-2 cursor-pointer rounded py-1 hover:bg-white"
		onclick={() => logo.play()}
	>
		Show off
	</button>
	<div class="flex gap-4">
		<button
			type="button"
			class="border-eigenweiss/40 hover:border-eigenweiss flex-1 cursor-pointer rounded border py-1"
			onclick={() => logo.front()}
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
</Bench>
