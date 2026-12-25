<!-- An experiment and its controls -->
<script>
	import { Canvas } from '@threlte/core';

	let { title, heading, scene, children } = $props();
</script>

<svelte:head>
	<title>{title} — Magos Cryptos</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main class="font-openmono flex h-dvh text-[1.333rem] portrait:flex-col">
	<h1 class="sr-only">{heading}</h1>

	<div class="min-h-0 min-w-0 flex-1 cursor-grab touch-none active:cursor-grabbing">
		<Canvas>{@render scene()}</Canvas>
	</div>

	<form
		class="flex flex-col justify-center-safe gap-1 overflow-y-auto p-5 portrait:max-h-[50dvh] landscape:w-[25rem]"
		onsubmit={(event) => event.preventDefault()}
	>
		{@render children()}
	</form>
</main>
