<script lang="ts">
	import Badge from '#lib/components/ui/Badge.svelte';
	import Icon from '#lib/components/ui/Icon.svelte';
	import SectionHeader from '#lib/components/ui/SectionHeader.svelte';
	import { projects } from '#lib/data/profile.ts';
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->
<section
	id="projects"
	class="border-t border-slate-200/80 py-14 sm:py-16 dark:border-slate-800/80 print:py-6"
>
	<div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
		<SectionHeader
			eyebrow="Projects"
			title="Featured Projects & GitHub Source"
			subtitle="Each project includes a direct GitHub repository link so recruiters can inspect the code structure."
		/>

		<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each projects as project (project.title)}
				<article
					class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white/85 p-6 shadow-2xs backdrop-blur-xs transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/75 dark:hover:border-indigo-500/50"
				>
					<div>
						<div class="flex items-start justify-between gap-3">
							<span
								class="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400"
							>
								<Icon name="code" class="h-4 w-4" />
							</span>
							{#if project.featured}
								<Badge variant="accent">Featured</Badge>
							{/if}
						</div>

						<h3 class="mt-4 text-lg font-bold text-slate-900 dark:text-white">{project.title}</h3>
						<p class="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
							{project.role}
						</p>
						<p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
							{project.description}
						</p>
					</div>

					<div class="mt-6">
						<div class="mb-4 flex flex-wrap gap-1.5">
							{#each project.technologies as tech (tech)}
								<Badge variant="neutral">{tech}</Badge>
							{/each}
						</div>

						<div
							class="flex items-center gap-3 border-t border-slate-100 pt-4 dark:border-slate-800"
						>
							<a
								href={project.githubUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 transition hover:text-indigo-600 dark:text-slate-200 dark:hover:text-indigo-400"
							>
								<Icon name="github" class="h-4 w-4" />
								<span>Source GitHub</span>
							</a>

							{#if project.demoUrl}
								<a
									href={project.demoUrl}
									class="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 transition hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
								>
									<span>Live Demo</span>
									<Icon name="arrow-up-right" class="h-3.5 w-3.5" />
								</a>
							{/if}
						</div>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
