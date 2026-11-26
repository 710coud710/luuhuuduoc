<script lang="ts">
	import SectionHeader from '#lib/components/ui/SectionHeader.svelte';
	import { profile } from '#lib/data/profile.ts';
</script>

<section id="about" class="py-14 sm:py-16 print:py-6">
	<div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
		<SectionHeader
			eyebrow="About"
			title="Profile & Career Objective"
			subtitle="A brief overview of my engineering focus and the value I bring to a product team."
		/>

		<div
			class="rounded-2xl border border-slate-200 bg-white/85 p-6 shadow-2xs backdrop-blur-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900/75"
		>
			<div class="space-y-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
				{#each profile.bio as paragraph, index (index)}
					<p>{paragraph}</p>
				{/each}
			</div>
		</div>
	</div>
</section>
