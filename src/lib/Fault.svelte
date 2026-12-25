<!-- What is shown for an address that isn't there, or when something breaks -->
<script>
	import { resolve } from '$app/paths';
	import Logo from '#lib/Logo.svelte';

	/** @type {{ status: number }} */
	let { status } = $props();

	const missing = $derived(status === 404);
	// The gear stands for the nought in the middle: 404, 500
	const [first, , last] = $derived(String(status));
</script>

<svelte:head>
	<title>{status} — Magos Cryptos</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main class="font-openmono flex min-h-dvh flex-col items-center justify-center p-5">
	<h1
		class="font-cinzel-decorative tablet:text-[14rem] flex items-center justify-center text-[9rem] leading-none font-black"
		aria-label={String(status)}
	>
		<span aria-hidden="true">{first}</span>
		<span aria-hidden="true">
			<Logo
				class="tablet:size-[11rem] mx-2 size-[7.5rem]"
				gearClass="origin-center [transform-box:fill-box] motion-safe:animate-jammed"
			/>
		</span>
		<span aria-hidden="true">{last}</span>
	</h1>

	<h2
		class="font-cinzel-decorative text-forged mt-8 mb-5 text-center text-[2rem] font-bold tracking-widest"
	>
		{missing ? 'Block Not Found' : 'Machine Spirit Displeased'}:
	</h2>
	<p class="text-left text-[1.667rem]">
		<span class="font-cinzel-decorative font-bold">Cause</span> &mdash;
		{missing ? 'reorg, typo or heresy' : 'ours, not yours'}<br />
		<span class="font-cinzel-decorative font-bold">Gas</span> &mdash; spent, non-refundable<br />
		<span class="font-cinzel-decorative font-bold">Remedy</span> &mdash;
		<a class="decoration-dashed decoration-from-font underline-offset-4" href={resolve('/')}>
			return to the canonical chain
		</a>
	</p>
</main>
