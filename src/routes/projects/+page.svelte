<script lang="ts">
	import ProjectsSection from '#lib/components/sections/ProjectsSection.svelte';
	import { profile } from '#lib/data/profile.ts';
</script>

<svelte:head>
	<title>Projects — {profile.name}</title>
</svelte:head>

<ProjectsSection />
