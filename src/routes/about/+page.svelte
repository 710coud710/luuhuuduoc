<script lang="ts">
	import AboutSection from '#lib/components/sections/AboutSection.svelte';
	// import ContactSection from '#lib/components/sections/ContactSection.svelte';
	import EducationSection from '#lib/components/sections/EducationSection.svelte';
	import ExperienceSection from '#lib/components/sections/ExperienceSection.svelte';
	import HeroSection from '#lib/components/sections/HeroSection.svelte';
	// import ProjectsSection from '#lib/components/sections/ProjectsSection.svelte';
	import SkillsSection from '#lib/components/sections/SkillsSection.svelte';
	import { profile } from '#lib/data/profile.ts';
</script>

<svelte:head>
	<title>About — {profile.name}</title>
</svelte:head>

<HeroSection />
<AboutSection />
<ExperienceSection />
<SkillsSection />
<EducationSection />
