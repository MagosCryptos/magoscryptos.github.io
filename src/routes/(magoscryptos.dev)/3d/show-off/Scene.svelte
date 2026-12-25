<script>
	import { T, useTask } from '@threlte/core';
	import { depth, swing } from '../easing.js';
	import { gearOf, omegaOf } from '../logo.js';
	import { made } from '../materials.js';
	import Stage from '../Stage.svelte';
	import { closed, gearTime, omegaTime, roll, turn } from './timeline.js';

	let {
		gearMaterial,
		omegaMaterial,
		thickness,
		bevel,
		gap,
		duration,
		perspective,
		pull,
		together,
		gearRoll,
		gearTumble,
		gearTwist,
		omegaTumble,
		omegaTwist,
		flat,
		loop,
		progress = $bindable(0),
		playing = $bindable(false)
	} = $props();

	const gear = $derived(gearOf(thickness, bevel));
	const omega = $derived(omegaOf(thickness, bevel));

	const REST = 1.2; // seconds the logo is held before it shows off
	let rested = 0;

	useTask(
		(delta) => {
			// A tab that was away is not owed the time it missed
			const passed = Math.min(delta, 0.05);
			if (progress >= 1) progress = 0;
			if (rested < REST) {
				rested += passed;
				return;
			}
			progress = Math.min(progress + passed / duration, 1);
			if (progress < 1) return;
			rested = 0;
			if (!loop) playing = false;
		},
		{ running: () => playing }
	);

	/** Show off now, without the wait */
	export function play() {
		progress = 0;
		rested = REST;
		playing = true;
	}

	// Tumble is about x, twist about y. The gear's twist carries its tumble, and the
	// omega's tumble its twist, so the two never turn alike
	const gearTurned = $derived(swing(gearTime(progress), pull));
	const omegaTurned = $derived(swing(omegaTime(progress), pull));
	const gearAt = $derived(turn(gearTurned, gearTwist, gearTumble));
	const rolled = $derived(roll(gearTurned, gearRoll));
	const omegaAt = $derived(turn(omegaTurned, omegaTumble, omegaTwist));
	const apart = $derived(flat ? 0 : gap * (1 - closed(progress)));

	// The lens, in degrees, runs in a straight line, or eased as the pieces are when
	// they go together. It is never quite shut
	const deep = $derived(depth(together ? swing(progress, pull) : progress));
	const lens = $derived(flat ? Math.max(perspective * deep, 0.12) : perspective);

	/** @type {Stage} */
	let stage;

	export const front = () => stage.front();
	export const picture = () => stage.picture();
</script>

<Stage bind:this={stage} {lens} />

<T.Group rotation.y={gearAt.outer}>
	<T.Group rotation.x={gearAt.inner}>
		<T.Group rotation.z={rolled}>
			<!-- An Euler of x, y, z turns about y first: the other way round from its parents -->
			<T.Group rotation={[gearAt.back.inner, gearAt.back.outer, 0]}>
				<T.Mesh position.z={-apart / 2}>
					<T is={gear} />
					<T.MeshPhysicalMaterial {...made(gearMaterial)} />
				</T.Mesh>
			</T.Group>
		</T.Group>
	</T.Group>
</T.Group>

<!-- The omega tumbles whole turns only, or it would land on its head: its twist alone needs putting back -->
<T.Group rotation.x={omegaAt.outer}>
	<T.Group rotation.y={omegaAt.inner + omegaAt.back.inner}>
		<T.Mesh position.z={apart / 2}>
			<T is={omega} />
			<T.MeshPhysicalMaterial {...made(omegaMaterial)} />
		</T.Mesh>
	</T.Group>
</T.Group>
