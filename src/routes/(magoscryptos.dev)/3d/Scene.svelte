<script>
	import { T, useTask, useThrelte } from '@threlte/core';
	import { OrbitControls } from '@threlte/extras';
	import { Color, ExtrudeGeometry, PMREMGenerator, Triangle, Vector3 } from 'three';
	import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
	import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
	import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
	import { GEAR, OMEGA } from '#lib/logo-paths.js';
	import { MATERIALS, resolved } from './materials.js';
	import { gearTime, nearness, omegaTime, roll, solidity, turn } from './timeline.js';

	let {
		gearMaterial,
		omegaMaterial,
		thickness,
		bevel,
		gap,
		duration,
		perspective,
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

	/** @param {string} name */
	const made = (name) => ({ ...MATERIALS[name], color: resolved(MATERIALS[name].color) });

	const { scene, renderer, camera, size, invalidate } = useThrelte();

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
	const gearAt = $derived(turn(gearTime(progress), gearTwist, gearTumble));
	const rolled = $derived(roll(gearTime(progress), gearRoll));
	const omegaAt = $derived(turn(omegaTime(progress), omegaTumble, omegaTwist));
	const solid = $derived(solidity(progress));
	const apart = $derived(flat ? 0 : gap * (1 - solid));

	// Flat, both pieces are bone, the site's own colour, laid over whatever the light and
	// the tone mapping made of them: the logo as the page draws it
	const paint = { value: 1 };
	const bone = { value: new Color(resolved('--color-bone')).convertLinearToSRGB() };
	$effect(() => {
		paint.value = flat ? 1 - solid : 0;
		invalidate();
	});

	/**
	 * Set as it is made: as a prop, Threlte takes `onBeforeCompile` for an event
	 * @param {import('three').Material} material
	 */
	function paintable(material) {
		material.onBeforeCompile = (shader) => {
			shader.uniforms.paint = paint;
			shader.uniforms.bone = bone;
			shader.fragmentShader =
				`uniform float paint;\nuniform vec3 bone;\n${shader.fragmentShader}`.replace(
					'#include <dithering_fragment>',
					`#include <dithering_fragment>
				gl_FragColor.rgb = mix(gl_FragColor.rgb, bone, paint);`
				);
		};
	}

	/** @type {import('three/examples/jsm/controls/OrbitControls.js').OrbitControls | undefined} */
	let controls = $state.raw();
	/** @type {import('three').PerspectiveCamera | undefined} */
	let eye = $state.raw();

	const REACH = 5.2; // from the middle to the edge of the view, by its shorter side

	// A dolly zoom: the camera comes near as its lens widens, so the logo keeps its size
	// and only its perspective grows. From afar it has no sides to see, and is flat
	const distance = $derived.by(() => {
		const nearest = REACH / Math.tan((perspective * Math.PI) / 360);
		return nearest / (flat ? Math.max(nearness(progress), 0.002) : 1);
	});
	const fov = $derived.by(() => {
		const aspect = $size.width / $size.height || 1;
		return (Math.atan(REACH / Math.min(aspect, 1) / distance) * 360) / Math.PI;
	});

	// Moved along the line it is on, which keeps the turn and zoom given it by hand
	let stood = 0;
	$effect(() => {
		if (!eye || !controls) return;
		if (stood) eye.position.multiplyScalar(distance / stood);
		else eye.position.set(0, 0, distance);
		stood = distance;
		eye.fov = fov;
		eye.near = distance / 100;
		eye.far = distance * 10;
		eye.updateProjectionMatrix();
		// Here, not as props: those land before the move, and would hold the camera back
		controls.minDistance = distance * 0.6;
		controls.maxDistance = distance * 4;
		invalidate();
	});

	export function front() {
		eye?.position.set(0, 0, distance);
		controls?.update();
		invalidate();
	}

	/** The view as it is now, with nothing behind it */
	export function picture() {
		renderer.render(scene, camera.current);
		return new Promise((done) => renderer.domElement.toBlob(done, 'image/png'));
	}
</script>

<T.PerspectiveCamera makeDefault bind:ref={eye}>
	<OrbitControls bind:ref={controls} enableDamping enablePan={false} />
</T.PerspectiveCamera>

<T.DirectionalLight position={[6, 9, 10]} intensity={2} />
<T.DirectionalLight position={[-9, -3, -6]} intensity={1} />

<T.Group rotation.y={gearAt.outer}>
	<T.Group rotation.x={gearAt.inner}>
		<T.Group rotation.z={rolled}>
			<!-- An Euler of x, y, z turns about y first: the other way round from its parents -->
			<T.Group rotation={[gearAt.back.inner, gearAt.back.outer, 0]}>
				<T.Mesh position.z={-apart / 2}>
					<T is={gear} />
					<T.MeshPhysicalMaterial oncreate={paintable} {...made(gearMaterial)} />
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
			<T.MeshPhysicalMaterial oncreate={paintable} {...made(omegaMaterial)} />
		</T.Mesh>
	</T.Group>
</T.Group>
