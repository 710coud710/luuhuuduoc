<script lang="ts">
	interface Props {
		eyebrow?: string;
		title: string;
		subtitle?: string;
	}

	let { eyebrow, title, subtitle }: Props = $props();
</script>

<div class="mb-8">
	{#if eyebrow}
		<p
			class="mb-1.5 text-xs font-semibold tracking-widest text-indigo-600 uppercase dark:text-indigo-400"
		>
			{eyebrow}
		</p>
	{/if}
	<h2 class="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
		{title}
	</h2>
	{#if subtitle}
		<p
			class="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400"
		>
			{subtitle}
		</p>
	{/if}
</div>
