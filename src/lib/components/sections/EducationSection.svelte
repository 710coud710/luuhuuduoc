<script lang="ts">
	import Badge from '#lib/components/ui/Badge.svelte';
	import Icon from '#lib/components/ui/Icon.svelte';
	import SectionHeader from '#lib/components/ui/SectionHeader.svelte';
	import { education } from '#lib/data/profile.ts';
</script>

<section
	id="education"
	class="border-t border-slate-200/80 py-14 sm:py-16 dark:border-slate-800/80 print:py-6"
>
	<div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
		<SectionHeader eyebrow="Education" title="Education & Background" />

		<div class="space-y-4">
			{#each education as item (item.school + item.period)}
				<div
					class="rounded-2xl border border-slate-200 bg-white/85 p-6 shadow-2xs backdrop-blur-xs dark:border-slate-800 dark:bg-slate-900/75"
				>
					<div class="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
						<div>
							<h3 class="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
								<Icon name="graduation" class="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
								<span>{item.degree}</span>
							</h3>
							<p class="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
								{item.school}
							</p>
						</div>
						<Badge variant="neutral">{item.period}</Badge>
					</div>
					{#if item.details}
						<p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
							{item.details}
						</p>
					{/if}
				</div>
			{/each}
		</div>
	</div>
</section>
