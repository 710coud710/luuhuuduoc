<script lang="ts">
	import Badge from '#lib/components/ui/Badge.svelte';
	import SectionHeader from '#lib/components/ui/SectionHeader.svelte';
	import { skillGroups } from '#lib/data/profile.ts';
</script>

<section
	id="skills"
	class="border-t border-slate-200/80 bg-white/75 py-14 backdrop-blur-xs sm:py-16 dark:border-slate-800/80 dark:bg-slate-900/50 print:bg-white print:py-6"
>
	<div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
		<SectionHeader
			eyebrow="Skills"
			title="Technical Skills & Expertise"
			subtitle="Languages, frameworks, and tools I use regularly in production development."
		/>

		<div class="grid gap-6 md:grid-cols-3">
			{#each skillGroups as group (group.category)}
				<div
					class="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-slate-950/60"
				>
					<h3 class="text-base font-bold text-slate-900 dark:text-white">{group.category}</h3>
					<div class="mt-4 flex flex-wrap gap-2">
						{#each group.items as skill (skill)}
							<Badge variant="neutral">{skill}</Badge>
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
