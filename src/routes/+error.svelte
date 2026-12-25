<!-- For the dev server and the router. GitHub Pages serves 404.html, built from the 404 route -->
<script>
	import { page } from '$app/state';
	import Fault from '#lib/Fault.svelte';
</script>

<Fault status={page.status} />
