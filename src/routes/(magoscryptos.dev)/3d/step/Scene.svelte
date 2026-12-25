<script>
	import { T, useTask } from '@threlte/core';
	import { depth, swing } from '../easing.js';
	import { gearOf, omegaOf } from '../logo.js';
	import { made } from '../materials.js';
	import Stage from '../Stage.svelte';
	import { angle, next } from './cog.js';

	let {
		gearMaterial,
		omegaMaterial,
		teeth,
		duration,
		pause,
		perspective,
		pull,
		ticking,
		progress = $bindable(0)
	} = $props();

	const gear = gearOf(1, 0);
	const omega = omegaOf(1, 0);

	let from = $state(0);
	let moving = $state(false);
	let begunWith = $state(0);
	// A step under way keeps to the teeth it began with
	const stride = $derived(moving ? begunWith : teeth);
	let waited = 0;

	function land() {
		from = next(from, stride);
		progress = 0;
		waited = 0;
	}

	/** One step now, without the wait, or what is left of the one the timeline is in */
	export function step() {
		if (moving) return;
		if (progress >= 1) land();
		begunWith = teeth;
		moving = true;
	}

	/** Hold it at one moment of a step @param {number} to */
	export function scrub(to) {
		moving = false;
		waited = 0;
		progress = to;
	}

	useTask(
		(delta) => {
			// A tab that was away is not owed the time it missed
			const passed = Math.min(delta, 0.05);
			if (!moving) {
				waited += passed;
				if (waited < pause) return;
				step();
			}
			progress = Math.min(progress + passed / duration, 1);
			if (progress < 1) return;
			land();
			moving = false;
		},
		// A step once begun is finished
		{ running: () => ticking || moving }
	);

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
