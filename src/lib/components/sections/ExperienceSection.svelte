<script lang="ts">
	import Badge from '#lib/components/ui/Badge.svelte';
	import Icon from '#lib/components/ui/Icon.svelte';
	import SectionHeader from '#lib/components/ui/SectionHeader.svelte';
	import { experiences } from '#lib/data/profile.ts';
</script>

<section
	id="experience"
	class="border-t border-slate-200/80 bg-white/75 py-14 backdrop-blur-xs sm:py-16 dark:border-slate-800/80 dark:bg-slate-900/50 print:bg-white print:py-6"
>
	<div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
		<SectionHeader
			eyebrow="Experience"
			title="Work History"
			subtitle="Roles, real-world projects, and key contributions throughout my software development journey."
		/>

		<div class="space-y-6">
			{#each experiences as exp (exp.role + exp.period)}
				<article
					class="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-slate-700"
				>
					<div class="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
						<div>
							<h3 class="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
								<Icon name="briefcase" class="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
								<span>{exp.role}</span>
							</h3>
							<p class="mt-0.5 text-sm font-medium text-slate-600 dark:text-slate-400">
								{exp.company} · {exp.location}
							</p>
						</div>
						<Badge variant="accent">{exp.period}</Badge>
					</div>

					<p class="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
						{exp.description}
					</p>

					<ul class="mt-4 list-disc space-y-1.5 pl-5 text-sm text-slate-700 dark:text-slate-300">
						{#each exp.achievements as achievement (achievement)}
							<li>{achievement}</li>
						{/each}
					</ul>

					<div class="mt-5 flex flex-wrap gap-2">
						{#each exp.technologies as tech (tech)}
							<Badge variant="neutral">{tech}</Badge>
						{/each}
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
