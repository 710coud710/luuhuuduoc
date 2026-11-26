<script lang="ts">
	import Icon from '#lib/components/ui/Icon.svelte';
	import SectionHeader from '#lib/components/ui/SectionHeader.svelte';
	import { profile } from '#lib/data/profile.ts';
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->
<section
	id="contact"
	class="border-t border-slate-200/80 bg-white/75 py-14 backdrop-blur-xs sm:py-16 dark:border-slate-800/80 dark:bg-slate-900/50 print:bg-white print:py-6"
>
	<div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
		<SectionHeader
			eyebrow="Contact"
			title="Get in Touch"
			subtitle="I welcome opportunities to discuss open roles or collaborate on new software projects."
		/>

		<div class="grid gap-4 sm:grid-cols-3">
			{#each profile.socials as social (social.label)}
				<a
					href={social.href}
					target={social.icon === 'mail' ? undefined : '_blank'}
					rel={social.icon === 'mail' ? undefined : 'noopener noreferrer'}
					class="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-indigo-500/50 dark:hover:bg-indigo-950/30"
				>
					<div class="flex items-center gap-3.5">
						<span
							class="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-slate-800 shadow-2xs ring-1 ring-slate-200 group-hover:text-indigo-600 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700 dark:group-hover:text-indigo-400"
						>
							<Icon name={social.icon} class="h-5 w-5" />
						</span>
						<div>
							<p class="text-sm font-bold text-slate-900 dark:text-white">{social.label}</p>
							<p class="text-xs text-slate-600 dark:text-slate-400">
								{social.username ?? social.href}
							</p>
						</div>
					</div>
					<Icon
						name="arrow-up-right"
						class="h-4 w-4 text-slate-400 transition group-hover:text-indigo-600 dark:text-slate-500 dark:group-hover:text-indigo-400"
					/>
				</a>
			{/each}
		</div>
	</div>
</section>
