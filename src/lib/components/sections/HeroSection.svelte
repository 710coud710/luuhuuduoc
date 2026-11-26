<script lang="ts">
	import Icon from '#lib/components/ui/Icon.svelte';
	import { profile } from '#lib/data/profile.ts';

	const email = profile.socials.find((s) => s.icon === 'mail');
	// const cvHref = profile.cvUrl ?? '#about';
	// const isExternalCv = cvHref.startsWith('http') || cvHref.endsWith('.pdf');
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->
<section
	id="top"
	class="border-b border-slate-200/80 bg-white/75 py-14 backdrop-blur-xs sm:py-20 dark:border-slate-800/80 dark:bg-slate-900/50 print:bg-white print:py-8"
>
	<div class="mx-auto max-w-5xl px-4 sm:px-6">
		<div class="flex flex-col items-start gap-6 sm:gap-30 sm:flex-row sm:items-center">
			<div class="w-full sm:w-auto sm:shrink-0">
				<img
					src={profile.avatarUrl}
					alt={`Portrait of ${profile.name}`}
					class="aspect-square w-full sm:h-72 sm:w-72 border-2 border-white  ring-1 ring-slate-200 dark:border-slate-800 dark:ring-slate-700"
				/>
			</div>

			<div class="space-y-5 ">
				<div>
					<h1 class="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
						{profile.name}
						{#if profile.nickname}
							<span class="ml-2 text-lg font-semibold text-slate-600 dark:text-slate-400">
								({profile.nickname})
							</span>
						{/if}
					</h1>
					<p class="mt-1 text-base font-medium text-slate-700 sm:text-lg dark:text-slate-200">
						{profile.role}
					</p>
				</div>

				<div class="flex items-center gap-x-5 gap-y-1.5 text-sm text-slate-600 dark:text-slate-400">
					<span class="inline-flex items-center gap-1.5">
						<Icon name="map-pin" class="h-4 w-4 text-slate-400 dark:text-slate-500" />
						{profile.location}
					</span>
				</div>
				<!-- Email -->
				<div class="flex items-center gap-x-5 gap-y-1.5 text-sm text-slate-600 dark:text-slate-400">
					{#if email}
						<span class="inline-flex items-center gap-1.5">
							<Icon name="mail" class="h-4 w-4 text-slate-400 dark:text-slate-500" />
							{email.username ?? email.href.replace('mailto:', '')}
						</span>
					{/if}
				</div>
				<!-- Phone -->
				<div class="flex items-center gap-x-5 gap-y-1.5 text-sm text-slate-600 dark:text-slate-400">
					<span class="inline-flex items-center gap-1.5">
						<Icon name="phone" class="h-4 w-4 text-slate-400 dark:text-slate-500" />
						{profile.numberPhone}
					</span>
				</div>
				<!-- Birthday -->
				<div class="flex items-center gap-x-5 gap-y-1.5 text-sm text-slate-600 dark:text-slate-400">
					<span class="inline-flex items-center gap-1.5">
						<Icon name="calendar" class="h-4 w-4 text-slate-400 dark:text-slate-500" />
						{profile.birthday}
					</span>
				</div>

				<!-- <div class="pt-1 print:hidden">
					<a
						href={cvHref}
						target={isExternalCv ? '_blank' : undefined}
						rel={isExternalCv ? 'noopener noreferrer' : undefined}
						class="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
					>
						<span>Open CV</span>
						<Icon name="arrow-up-right" class="h-4 w-4" />
					</a>
				</div> -->
			</div>
		</div>
	</div>
</section>
