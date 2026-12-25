<script>
	import { prefersReducedMotion } from 'svelte/motion';
	import Bench from '../Bench.svelte';
	import Check from '../Check.svelte';
	import Material from '../Material.svelte';
	import Slider from '../Slider.svelte';
	import { TEETH } from './cog.js';
	import Scene from './Scene.svelte';

	let gearMaterial = $state('Iron');
	let omegaMaterial = $state('Bone');
	let teeth = $state(6);
	let duration = $state(0.4);
	let pause = $state(0.6);
	let perspective = $state(0);
	let pull = $state(1.8);
	let ticking = $state(!prefersReducedMotion.current);

	let progress = $state(0);

	/** @type {Scene} */
	let logo;

	/** @param {number} to */
	function scrub(to) {
		ticking = false;
		logo.scrub(to);
	}
</script>

<Bench title="Step" heading="The gear of the Magos Cryptos logo, turning in steps">
	{#snippet scene()}
		<Scene
			bind:this={logo}
			bind:progress
			{gearMaterial}
			{omegaMaterial}
			{teeth}
			{duration}
			{pause}
			{perspective}
			{pull}
			{ticking}
		/>
	{/snippet}

	<Material label="Gear" bind:value={gearMaterial} />
	<Material label="Omega" bind:value={omegaMaterial} />
	<Slider label="Teeth" bind:value={teeth} min={1} max={TEETH} step={1} />
	<Slider label="Seconds" bind:value={duration} min={0.1} max={2} />
	<Slider label="Pause" bind:value={pause} min={0} max={2} />
	<Slider label="Perspective" bind:value={perspective} min={0} max={70} step={1} />
	<Slider label="Swing" bind:value={pull} min={0} max={3} step={0.1} />
	<Slider label="Timeline" bind:value={() => progress, scrub} min={0} max={1} />
	<Check label="Ticking" bind:checked={ticking} />
	<button
		type="button"
		class="bg-eigenweiss text-eigengrau mt-2 cursor-pointer rounded py-1 hover:bg-white"
		onclick={() => logo.step()}
	>
		Step
	</button>
	<button
		type="button"
		class="border-eigenweiss/40 hover:border-eigenweiss cursor-pointer rounded border py-1"
		onclick={() => logo.front()}
	>
		Face front
	</button>
</Bench>
