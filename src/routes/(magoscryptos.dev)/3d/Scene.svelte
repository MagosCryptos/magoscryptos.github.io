<script>
	import { T, useTask, useThrelte } from '@threlte/core';
	import { OrbitControls } from '@threlte/extras';
	import { ExtrudeGeometry, PMREMGenerator, Triangle, Vector3 } from 'three';
	import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
	import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
	import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
	import { GEAR, OMEGA } from '#lib/logo-paths.js';
	import { MATERIALS } from './materials.js';

	let { gearMaterial, omegaMaterial, thickness, bevel, gap, speed, gyroscope } = $props();

	const { scene, renderer, camera, size, invalidate } = useThrelte();

	const FOV = 35;
	const BOX = 800; // the logo's, 8 units across in the scene

	/** @param {string} d */
	const shapesOf = (d) =>
		new SVGLoader()
			.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`)
			.paths.flatMap((path) => path.toShapes());
	const gearShapes = shapesOf(GEAR);
	const omegaShapes = shapesOf(OMEGA);

	/**
	 * Smoothing leans the edges of the flat front and back into the bevel, which
	 * streaks their long triangles: they face straight out again
	 * @param {import('three').BufferGeometry} geometry
	 */
	function flattenCaps(geometry) {
		const { position, normal } = geometry.attributes;
		const triangle = new Triangle();
		const facing = new Vector3();
		for (let i = 0; i < position.count; i += 3) {
			triangle.setFromAttributeAndIndices(position, i, i + 1, i + 2);
			triangle.getNormal(facing);
			if (Math.abs(facing.z) < 0.9999) continue;
			for (let corner = i; corner < i + 3; corner++) normal.setXYZ(corner, 0, 0, facing.z);
		}
	}

	/**
	 * @param {import('three').Shape[]} shapes
	 * @param {number} depth
	 * @param {number} edge
	 */
	function extrude(shapes, depth, edge) {
		const geometry = new ExtrudeGeometry(shapes, {
			depth: depth * 100,
			curveSegments: 32,
			bevelEnabled: edge > 0,
			bevelThickness: edge * 100,
			bevelSize: edge * 100,
			// Inwards, so a bevel takes nothing from the gaps between the teeth
			bevelOffset: -edge * 100,
			bevelSegments: 4
		});
		geometry.translate(-BOX / 2, -BOX / 2, -depth * 50);
		// Half a turn about x, not a flip of y, which would turn the faces inside out
		geometry.rotateX(Math.PI);
		geometry.scale(0.01, 0.01, 0.01);
		const smooth = toCreasedNormals(geometry, 0.5);
		if (smooth !== geometry) geometry.dispose();
		flattenCaps(smooth);
		return smooth;
	}

	const gear = $derived(extrude(gearShapes, thickness, bevel));
	const omega = $derived(extrude(omegaShapes, thickness, bevel));

	// Far enough to hold the logo by whichever side is shorter
	const distance = $derived.by(() => {
		const aspect = $size.width / $size.height || 1;
		return 5.2 / Math.tan((FOV * Math.PI) / 360) / Math.min(aspect, 1);
	});

	// Something for metal to reflect, made here: nothing is downloaded
	$effect(() => {
		const generator = new PMREMGenerator(renderer);
		const room = new RoomEnvironment();
		const target = generator.fromScene(room, 0.04);
		scene.environment = target.texture;
		invalidate();
		return () => {
			scene.environment = null;
			target.dispose();
			room.dispose();
			generator.dispose();
		};
	});

	let angle = $state(0);

	/*
	 * The gyroscope: the gear tumbles about x and carries the omega, which spins
	 * about y inside it, clear of it up to a thickness of 2.5 while the two share a
	 * centre, so the gap closes. Their rates are the golden ratio apart, so the figure
	 * never repeats. Let go of, each swings on to its nearest whole turn: the logo again
	 */
	const TURN = Math.PI * 2;
	const RATES = [3, 3 * 1.618]; // radians a second, at a speed of 1
	let gimbals = $state([0, 0]);
	let engaged = $state(0); // 0 the logo, 1 the gyroscope
	let settled = $state(true);
	let rates = [0, 0];
	/** @type {number[] | null} */
	let goals = null;

	$effect(() => {
		void [gyroscope, speed];
		settled = false;
	});

	useTask(
		(delta) => {
			// A tab that was away is not owed the turns it missed
			const passed = Math.min(delta, 0.05);
			angle -= passed * speed;
			engaged += ((gyroscope ? 1 : 0) - engaged) * (1 - Math.exp(-5 * passed));

			if (gyroscope) {
				goals = null;
				const grip = 1 - Math.exp(-2 * passed);
				rates = rates.map((rate, i) => rate + (RATES[i] * speed - rate) * grip);
			} else {
				goals ??= gimbals.map((at, i) => Math.round((at + rates[i] / 2) / TURN) * TURN);
				// A spring that arrives without swinging past
				rates = rates.map((rate, i) => rate + (9 * (goals[i] - gimbals[i]) - 6 * rate) * passed);
			}
			gimbals = gimbals.map((at, i) => at + rates[i] * passed);

			const still = rates.every((rate) => Math.abs(rate) < 0.001);
			if (!still || speed !== 0) return;
			if (gyroscope ? engaged < 0.999 : engaged > 0.001) return;
			if (goals) gimbals = goals;
			settled = true;
		},
		{ running: () => speed !== 0 || !settled }
	);

	const apart = $derived(gap * (1 - engaged));

	/** @type {import('three/examples/jsm/controls/OrbitControls.js').OrbitControls | undefined} */
	let controls = $state.raw();

	export function front() {
		camera.current.position.set(0, 0, distance);
		controls?.update();
		invalidate();
	}

	/** The view as it is now, with nothing behind it */
	export function picture() {
		renderer.render(scene, camera.current);
		return new Promise((done) => renderer.domElement.toBlob(done, 'image/png'));
	}
</script>

<T.PerspectiveCamera
	makeDefault
	fov={FOV}
	position={[distance * 0.42, distance * 0.2, distance * 0.885]}
>
	<OrbitControls
		bind:ref={controls}
		enableDamping
		enablePan={false}
		minDistance={6}
		maxDistance={60}
	/>
</T.PerspectiveCamera>

<T.DirectionalLight position={[6, 9, 10]} intensity={2} />
<T.DirectionalLight position={[-9, -3, -6]} intensity={1} />

<T.Group rotation.x={gimbals[0]}>
	<T.Mesh rotation.z={angle} position.z={-apart / 2}>
		<T is={gear} />
		<T.MeshPhysicalMaterial {...MATERIALS[gearMaterial]} />
	</T.Mesh>

	<T.Group rotation.y={gimbals[1]}>
		<T.Mesh position.z={apart / 2}>
			<T is={omega} />
			<T.MeshPhysicalMaterial {...MATERIALS[omegaMaterial]} />
		</T.Mesh>
	</T.Group>
</T.Group>
