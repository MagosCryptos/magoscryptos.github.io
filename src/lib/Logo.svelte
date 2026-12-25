<script>
	import bone from './bone.webp';
	import { GEAR, OMEGA } from './logo-paths.js';

	let { class: className = '', gearClass = '' } = $props();
	const id = $props.id();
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
	<!-- Lit a quarter of the way down, as text-forged is -->
	<linearGradient id="{id}-iron" x1="0" y1="0" x2="0" y2="1">
		<stop offset="0" class="[stop-color:var(--color-iron)]" />
		<stop offset="0.25" class="[stop-color:var(--color-iron-lit)]" />
		<stop offset="1" class="[stop-color:var(--color-iron)]" />
	</linearGradient>
	<!-- A hint of stain and mottling over plain bone, which shows alone until they load -->
	<pattern id="{id}-bone" width="800" height="800" patternUnits="userSpaceOnUse">
		<rect class="fill-bone" width="800" height="800" />
		<!-- No bigger than the omega needs -->
		<image href={bone} x="225" y="225" width="350" height="350" />
	</pattern>
	<path
		d={GEAR}
		id="path4"
		class={gearClass}
		fill="url(#{id}-iron)"
		style="stroke-width:0.816702"
		aria-label="cog"
	/>
	<path
		fill="url(#{id}-bone)"
		style="font-weight:bold;font-size:510px;line-height:850px;font-family:'Corsiva Hebrew';-inkscape-font-specification:'Corsiva Hebrew Bold';text-align:end;text-anchor:end;stroke:#482878;stroke-width:0.0437664;stroke-linecap:square;stroke-dasharray:0.0437664, 0.131299;paint-order:markers stroke fill"
		d={OMEGA}
		id="text1-1"
		aria-label="Ω"
	/>
</svg>
