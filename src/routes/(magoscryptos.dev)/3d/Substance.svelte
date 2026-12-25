<!-- What a mesh is made of -->
<script>
	import { T, useThrelte } from '@threlte/core';
	import { made } from './materials.js';

	/** @type {{ name: string }} one of MATERIALS */
	let { name } = $props();

	const { invalidate } = useThrelte();
	const material = $derived(made(name, invalidate));
</script>

<T is={material} />
