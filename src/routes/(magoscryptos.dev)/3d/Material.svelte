<script>
	import { MATERIALS } from './materials.js';

	let { label, value = $bindable() } = $props();
</script>

<div class="flex items-center justify-between gap-4">
	<label for={label}>{label}</label>
	<select
		id={label}
		class="border-eigenweiss/40 bg-eigengrau w-[13rem] rounded py-1 text-[1.333rem]"
		bind:value
	>
		{#each Object.keys(MATERIALS) as name (name)}
			<option>{name}</option>
		{/each}
	</select>
</div>
