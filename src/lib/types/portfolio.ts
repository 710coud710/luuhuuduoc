export interface SocialLink {
	label: string;
	href: string;
	icon: 'github' | 'linkedin' | 'mail' | 'globe';
	username?: string;
}

export interface Profile {
	avatarUrl?: string;
	cvUrl?: string;
	name: string;
	nickname: string;
	displayName: string;
	numberPhone?: string;
	birthday: string;
	role: string;
	location: string;
	availability: string;
	bio: string[];
	socials: SocialLink[];
}

export interface SkillGroup {
	category: string;
	items: string[];
}

export interface ExperienceItem {
	role: string;
	company: string;
	period: string;
	location: string;
	description: string;
	achievements: string[];
	technologies: string[];
}

export interface ProjectItem {
	title: string;
	description: string;
	role: string;
	technologies: string[];
	githubUrl: string;
	demoUrl?: string;
	featured?: boolean;
}

export interface EducationItem {
	school: string;
	degree: string;
	period: string;
	details?: string;
}

export interface NavItem {
	label: string;
	href: string;
}
