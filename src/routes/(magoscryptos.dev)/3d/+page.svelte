<script>
	import { resolve } from '$app/paths';

	const EXPERIMENTS = [
		{ path: '/3d/show-off', name: 'Show off', about: 'flat, a gyroscope spin, flat again' },
		{ path: '/3d/step', name: 'Step', about: 'the cog kicks round, the omega holds still' }
	];
</script>

<svelte:head>
	<title>3D experiments — Magos Cryptos</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main class="font-openmono flex min-h-dvh flex-col items-center justify-center p-5">
	<h1
		class="font-cinzel-decorative text-forged mb-5 text-center text-[2rem] font-bold tracking-widest"
	>
		Experiments:
	</h1>
	<ul class="text-[1.667rem]">
		{#each EXPERIMENTS as { path, name, about } (path)}
			<li>
				<a
					class="font-cinzel-decorative font-bold decoration-dashed decoration-from-font underline-offset-4"
					href={resolve(path)}
				>
					{name}
				</a>
				&mdash; {about}
			</li>
		{/each}
	</ul>
</main>
