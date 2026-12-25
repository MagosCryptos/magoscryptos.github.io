<script>
	import '../../app.css';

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
	<meta name="viewport" content="width=device-width, initial-scale=1" />
</svelte:head>

<!-- naked layout -->
{@render children()}
