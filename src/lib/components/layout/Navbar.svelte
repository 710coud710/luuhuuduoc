<script lang="ts">
	import Icon from '#lib/components/ui/Icon.svelte';
	import ThemeToggle from '#lib/components/ui/ThemeToggle.svelte';
	import { navItems, profile } from '#lib/data/profile.ts';

	const github = profile.socials.find((s) => s.icon === 'github');
	let mobileMenuOpen = $state(false);

	function closeMenu() {
		mobileMenuOpen = false;
	}

	function handlePrint() {
		window.print();
	}
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->
<header
	class="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/80 print:hidden"
>
	<div class="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
		<nav class="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
			{#each navItems as item (item.href)}
				<a
					href={item.href}
					class="text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
				>
					{item.label}
				</a>
			{/each}
		</nav>

		<div class="hidden items-center gap-2.5 md:flex">
			<ThemeToggle />
			{#if github}
				<a
					href={github.href}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
				>
					<Icon name="github" class="h-4 w-4" />
					<span>{github.label}</span>
				</a>
			{/if}
			<button
				type="button"
				onclick={handlePrint}
				class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
			>
				<Icon name="printer" class="h-3.5 w-3.5" />
				<span>Print CV</span>
			</button>
		</div>

		<div class="flex items-center gap-2 md:hidden">
			<ThemeToggle />
			<button
				type="button"
				class="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 dark:border-slate-700 dark:text-slate-200"
				aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
				aria-expanded={mobileMenuOpen}
				onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
			>
				<Icon name={mobileMenuOpen ? 'close' : 'menu'} class="h-5 w-5" />
			</button>
		</div>
	</div>

	{#if mobileMenuOpen}
		<div
			class="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-slate-950"
		>
			<nav class="flex flex-col gap-3" aria-label="Mobile navigation">
				{#each navItems as item (item.href)}
					<a
						href={item.href}
						onclick={closeMenu}
						class="rounded-md px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
					>
						{item.label}
					</a>
				{/each}
			</nav>
			<div
				class="mt-4 flex items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800"
			>
				{#if github}
					<a
						href={github.href}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
					>
						<Icon name="github" class="h-4 w-4" />
						<span>{github.label}</span>
					</a>
				{/if}
				<button
					type="button"
					onclick={() => {
						closeMenu();
						handlePrint();
					}}
					class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white dark:bg-indigo-600"
				>
					<Icon name="printer" class="h-3.5 w-3.5" />
					<span>Print CV</span>
				</button>
			</div>
		</div>
	{/if}
</header>
