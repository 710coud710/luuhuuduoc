<script lang="ts">
	import ContactSection from '#lib/components/sections/ContactSection.svelte';
	import { profile } from '#lib/data/profile.ts';
</script>

<svelte:head>
	<title>Contact — {profile.name}</title>
</svelte:head>

<ContactSection />
