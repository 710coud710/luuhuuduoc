<script lang="ts">
	import './layout.css';
	import { page } from '$app/state';
	import favicon from '#lib/assets/favicon.svg';
	import Footer from '#lib/components/layout/Footer.svelte';
	import Navbar from '#lib/components/layout/Navbar.svelte';
	import { profile } from '#lib/data/profile.ts';
	import { theme } from '#lib/stores/theme.svelte.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	let isHome = $derived(page.url.pathname === '/');

	$effect(() => {
		theme.init();
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>{profile.name} ({profile.displayName}) — Portfolio</title>
	<meta
		name="description"
		content={`Portfolio of ${profile.name} (${profile.nickname}) - ${profile.role}.`}
	/>
</svelte:head>

<div class="relative flex min-h-screen flex-col text-slate-900 dark:text-slate-100">
	<!-- Decorative ambient background -->
	<div
		class="pointer-events-none fixed inset-0 -z-10 overflow-hidden print:hidden"
		aria-hidden="true"
	>
		<div class="bg-grid-pattern absolute inset-0"></div>
		<div
			class="absolute -top-36 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-indigo-200/40 blur-3xl dark:bg-indigo-600/15"
		></div>
		<div
			class="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-sky-200/35 blur-3xl dark:bg-sky-500/10"
		></div>
	</div>

	{#if !isHome}
		<Navbar />
	{/if}
	<main class="flex-1">
		{@render children()}
	</main>
	<Footer />
</div>
