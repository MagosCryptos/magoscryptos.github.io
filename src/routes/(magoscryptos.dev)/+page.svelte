<script>
	import Logo from '#lib/Logo.svelte';
</script>

<main class="font-openmono flex min-h-dvh flex-col justify-stretch">
	<article
		class="flex min-h-dvh w-dvw items-center justify-evenly portrait:flex-col portrait:justify-stretch landscape:flex-row"
	>
		<section class="w-[21rem] justify-self-start p-5 portrait:w-full">
			<div class="animate-appear mx-auto flex max-w-[17.5rem] flex-col place-self-center">
				<Logo class="tablet:mt-10 tablet:mb-5 tablet:size-[13rem] mx-auto mt-4 mb-3 size-[10rem]" />

				<h1
					class="font-cinzel-decorative text-center text-[1.667rem] font-extrabold tracking-wider tracking-widest"
				>
					<span class="text-bone">Magos</span> <span class="text-forged inline-block">Cryptos</span>
				</h1>
			</div>
		</section>

		<section
			class="tablet:min-h-[31rem] flex min-h-[27rem] w-1/2 animate-[appear_0.2s] flex-col items-center justify-center p-5 portrait:w-full portrait:shrink-0 landscape:w-[42rem]"
		>
			<h2
				class="font-cinzel-decorative text-forged mb-5 w-full text-center text-[2rem] font-bold tracking-widest"
			>
				Released:
			</h2>
			<p class="mb-8 w-full max-w-[42rem] text-left text-[1.667rem] font-normal">
				<a class="mt-9" href="https://github.com/MagosCryptos/heavy">
					<span class="font-cinzel-decorative font-bold">HEAVY</span>
				</a>
				&mdash; BOLD&rsquo;s frontend ported to SvelteKit<br />
				<a class="mt-9" href="https://github.com/MagosCryptos/web3state-svelte">
					<span class="font-cinzel-decorative font-bold">web3state-svelte</span>
				</a>
				&mdash; live chain state and robust transactions for Svelte 5<br />
			</p>

			<h2
				class="font-cinzel-decorative text-forged mb-5 w-full text-center text-[2rem] font-bold tracking-widest"
			>
				Coming Soon:
			</h2>
			<p class="w-full max-w-[42rem] text-left text-[1.667rem] font-normal">
				<a class="mt-9">
					<span class="font-cinzel-decorative font-bold">ChainSword</span>
				</a>
				&mdash; AMM to clawback value from sandwich attacks<br />
				<a class="mt-9" href="https://bold.magoscryptos.dev">
					<span class="font-cinzel-decorative font-bold">BOLD frontend</span>
				</a>
				&mdash; independently run frontend for BOLD stablecoin<br />
				<!-- <a
					class="mt-6"
					href={resolve('/glider')}
				>
					<span class="font-cinzel-decorative font-bold">Glider</span></a
				>
				&mdash; AMM with Personalised Continuous Adjustable Rebalancing<br /> -->
			</p>
			<p class="mt-5">
				<a href="https://github.com/MagosCryptos">
					<svg
						class="size-11"
						viewBox="0 0 98 96"
						width="98"
						height="96"
						xmlns="http://www.w3.org/2000/svg"
					>
						<!-- As the text of links (app.css) -->
						<linearGradient id="iron" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0" class="[stop-color:var(--color-iron)]" />
							<stop offset="0.5" class="[stop-color:var(--color-iron-lit)]" />
							<stop offset="1" class="[stop-color:var(--glow)]" />
						</linearGradient>
						<path
							fill="url(#iron)"
							fill-rule="evenodd"
							clip-rule="evenodd"
							d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z"
						/>
					</svg>
				</a>
			</p>
		</section>
	</article>
</main>
