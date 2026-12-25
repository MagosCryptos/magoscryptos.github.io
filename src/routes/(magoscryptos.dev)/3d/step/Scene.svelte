<script>
	import { T, useTask } from '@threlte/core';
	import { depth, swing } from '../easing.js';
	import { gearOf, omegaOf } from '../logo.js';
	import { made } from '../materials.js';
	import Stage from '../Stage.svelte';
	import { angle, next } from './cog.js';

	let { gearMaterial, omegaMaterial, teeth, duration, pause, perspective, pull, ticking } =
		$props();

	const gear = gearOf(1, 0);
	const omega = omegaOf(1, 0);

	let from = $state(0);
	let progress = $state(0);
	let asked = $state(false);
	// The teeth of the step under way, whatever is asked for the next
	let stride = $state(0);
	let waited = 0;

	useTask(
		(delta) => {
			// A tab that was away is not owed the time it missed
			const passed = Math.min(delta, 0.05);
			if (progress === 0) {
				waited += passed;
				if (!asked && waited < pause) return;
				stride = teeth;
			}
			progress = Math.min(progress + passed / duration, 1);
			if (progress < 1) return;
			from = next(from, stride);
			progress = 0;
			waited = 0;
			asked = false;
		},
		// A step once begun is finished
		{ running: () => ticking || asked || progress > 0 }
	);

	/** One step now, without the wait */
	export function step() {
		asked = true;
	}

	const turned = $derived(swing(progress, pull));
	const lens = $derived(Math.max(perspective * depth(turned), 0.12));

	/** @type {Stage} */
	let stage;

	export const front = () => stage.front();
</script>

<Stage bind:this={stage} {lens} />

<T.Mesh rotation.z={angle(from, stride, turned)}>
	<T is={gear} />
	<T.MeshPhysicalMaterial {...made(gearMaterial)} />
</T.Mesh>

<T.Mesh>
	<T is={omega} />
	<T.MeshPhysicalMaterial {...made(omegaMaterial)} />
</T.Mesh>
