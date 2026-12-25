<!-- What every scene stands on: the camera, the light, and something for metal to reflect -->
<script>
	import { T, useThrelte } from '@threlte/core';
	import { OrbitControls } from '@threlte/extras';
	import { PMREMGenerator } from 'three';
	import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

	/** @type {{ lens: number }} degrees of perspective: next to none and all is flat */
	let { lens } = $props();

	const { scene, renderer, camera, size, invalidate } = useThrelte();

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

	/** @type {import('three/examples/jsm/controls/OrbitControls.js').OrbitControls | undefined} */
	let controls = $state.raw();
	/** @type {import('three').PerspectiveCamera | undefined} */
	let eye = $state.raw();

	const REACH = 5.2; // from the middle to the edge of the view, by its shorter side

	// A dolly zoom: the camera comes near as its lens widens, so the logo keeps its size
	// and only its perspective grows. From afar it has no sides to see, and is flat
	const distance = $derived(REACH / Math.tan((lens * Math.PI) / 360));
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
