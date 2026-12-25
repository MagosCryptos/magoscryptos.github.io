<script>
	let { label, value = $bindable(), min, max, step = 0.01, disabled = false } = $props();
</script>

<label class="flex items-center gap-3" class:opacity-40={disabled}>
	<span class="flex-1">{label}</span>
	<span class="tabular-nums" aria-hidden="true">{+value.toFixed(2)}</span>
	<input
		class="accent-eigenweiss w-[8.5rem]"
		type="range"
		{disabled}
		{min}
		{max}
		{step}
		bind:value
	/>
</label>
