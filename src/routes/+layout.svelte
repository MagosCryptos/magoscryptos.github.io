<script>
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
	<link
		href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&display=swap"
		rel="stylesheet"
	/>

	<title>Magos Cryptos</title>

	<meta name="theme-color" content="#16161D" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Magos Cryptos" />
	<meta property="og:title" content="Magos Cryptos" />
	<meta
		property="og:description"
		content="Home of HEAVY, a modern frontend for BOLD stablecoin, and web3state-svelte"
	/>
	<meta property="og:url" content="https://magoscryptos.dev/" />
	<meta property="og:image" content="https://magoscryptos.dev/og.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="The Magos Cryptos logo: an omega inside a gear" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
</svelte:head>

<!-- naked layout -->
{@render children()}
