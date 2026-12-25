<script>
	import { GEAR, OMEGA } from './logo-paths.js';

	let { class: className = '', gearClass = '' } = $props();
</script>

<svg
	class={className}
	version="1.1"
	x="0px"
	y="0px"
	viewBox="0 0 800 800"
	xml:space="preserve"
	width="800"
	height="800"
	id="svg1"
	xmlns="http://www.w3.org/2000/svg"
	xmlns:svg="http://www.w3.org/2000/svg"
>
	<path
		fill="currentColor"
		d={GEAR}
		id="path4"
		class={gearClass}
		style="stroke-width:0.816702"
		aria-label="cog"
	/>
	<path
		fill="currentColor"
		style="font-weight:bold;font-size:510px;line-height:850px;font-family:'Corsiva Hebrew';-inkscape-font-specification:'Corsiva Hebrew Bold';text-align:end;text-anchor:end;stroke:#482878;stroke-width:0.0437664;stroke-linecap:square;stroke-dasharray:0.0437664, 0.131299;paint-order:markers stroke fill"
		d={OMEGA}
		id="text1-1"
		aria-label="Ω"
	/>
</svg>
