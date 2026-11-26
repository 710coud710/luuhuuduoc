<script lang="ts">
	import Icon from '#lib/components/ui/Icon.svelte';
	import { theme } from '#lib/stores/theme.svelte.ts';

	interface Props {
		showLabel?: boolean;
	}

	let { showLabel = false }: Props = $props();
</script>

<button
	type="button"
	onclick={() => theme.toggle()}
	aria-label={theme.current === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
	title={theme.current === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
	class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white/90 px-2.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs backdrop-blur-sm transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
>
	<Icon
		name={theme.current === 'dark' ? 'moon' : 'sun'}
		class="h-4 w-4 text-amber-500 dark:text-amber-400"
	/>
	{#if showLabel}
		<span>{theme.current === 'dark' ? 'Light' : 'Dark'}</span>
	{/if}
</button>
