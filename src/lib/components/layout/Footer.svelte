<script lang="ts">
	import Icon from '#lib/components/ui/Icon.svelte';
	import { profile } from '#lib/data/profile.ts';

	const year = new Date().getFullYear();
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->
<footer
	class="border-t border-slate-200 bg-white py-4 dark:border-slate-800 dark:bg-slate-950 print:hidden"
>
	<div
		class="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-800 dark:text-slate-200"
	>
		<div class="flex items-center gap-4">
			{#each profile.socials as social (social.label)}
				<a
					href={social.href}
					target={social.icon === 'mail' ? undefined : '_blank'}
					rel={social.icon === 'mail' ? undefined : 'noopener noreferrer'}
					class="inline-flex items-center gap-1.5 transition hover:text-blue-800 dark:hover:text-blue-400"
					aria-label={social.label}
				>
					<Icon name={social.icon} class="h-4 w-4" />
					<span class="text-xs font-medium">{social.label}</span>
				</a>
			{/each}
		</div>
		<p>
			Copyright © {year} All Rights Reserved. Built and designed by
			<span class="font-semibold text-black dark:text-white">{profile.name}</span>
			with <span class="font-semibold">SvelteKit</span>,
			<span class="font-semibold">TypeScript</span> and
			<span class="font-semibold">Tailwind CSS</span>.
		</p>
	</div>
</footer>
