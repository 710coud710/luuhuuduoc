<script lang="ts">
	// import Badge from '#lib/components/ui/Badge.svelte';
	// import Icon from '#lib/components/ui/Icon.svelte';
	import ThemeToggle from '#lib/components/ui/ThemeToggle.svelte';
	import { profile } from '#lib/data/profile.ts';

	interface RouteCard {
		title: string;
		href: string;
	}

	const routeCards: RouteCard[] = [
		{
			title: 'About',
			href: '/about'
		},
		{
			title: 'Projects',
			href: '/projects'
		},
		{
			title: 'Contact',
			href: '/contact'
		}
	];
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->
<div class="fixed top-4 right-4 z-40 print:hidden">
	<ThemeToggle showLabel />
</div>

<section class="flex min-h-[calc(100vh-5.5rem)] items-center justify-center px-4 py-14 sm:px-6">
	<div class="w-full max-w-3xl">
		<div class="flex flex-col items-center text-center">
			<div class="relative">
				<img
					src={profile.avatarUrl}
					alt={`Portrait of ${profile.name}`}
					class="h-28 w-28 rounded-full border-4 border-white object-cover shadow-md ring-1 ring-slate-200 sm:h-32 sm:w-32 dark:border-slate-800 dark:ring-slate-700"
				/>
			</div>

			<!-- <div class="mt-5 flex flex-wrap items-center justify-center gap-2">
				<Badge variant="success">
					<span class="h-2 w-2 rounded-full bg-emerald-500"></span>
					{profile.availability}
				</Badge>
				<Badge variant="neutral">
					<Icon name="map-pin" class="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
					{profile.location}
				</Badge>
			</div> -->

			<h1
				class="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white"
			>
				{profile.name}
			</h1>
			<p class="mt-2 text-sm font-medium text-slate-600 dark:text-white">
				{profile.role}
			</p>

			<!-- {#if github || email}
				<div class="mt-5 flex flex-wrap items-center justify-center gap-3">
					{#if github}
						<a
							href={github.href}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-2xs transition hover:bg-indigo-600 sm:text-sm dark:bg-indigo-600 dark:hover:bg-indigo-500"
						>
							<Icon name="github" class="h-4 w-4" />
							<span>{github.username ?? github.label}</span>
						</a>
					{/if}
					{#if email}
						<a
							href={email.href}
							class="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/90 px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50 sm:text-sm dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
						>
							<Icon name="mail" class="h-4 w-4 text-slate-600 dark:text-slate-300" />
							<span>{email.label}</span>
						</a>
					{/if}
				</div>
			{/if} -->
		</div>

		<nav aria-label="Section navigation" class="mt-10 grid gap-4 sm:grid-cols-3">
			{#each routeCards as card (card.href)}
				<a
					href={card.href}
					class="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white/85 p-5 text-center shadow-2xs hover:border-indigo-300 hover:shadow-md dark:border-slate-300 dark:bg-slate-900/75 dark:hover:border-indigo-500/50"
				>
					<div>
						<h2
							class="text-base font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400"
						>
							{card.title}
						</h2>
					</div>
				</a>
			{/each}
		</nav>
	</div>
</section>
