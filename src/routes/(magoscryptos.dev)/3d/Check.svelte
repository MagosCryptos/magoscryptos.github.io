<script>
	let { label, checked = $bindable() } = $props();
</script>

<label class="flex cursor-pointer items-center justify-between gap-4">
	{label}
	<input
		type="checkbox"
		class="border-eigenweiss/40 text-eigenweiss size-5 cursor-pointer rounded bg-transparent"
		bind:checked
	/>
</label>
