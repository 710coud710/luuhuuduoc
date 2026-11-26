import aaAvatar from '#lib/assets/langdu.jpg';
import type {
	EducationItem,
	ExperienceItem,
	NavItem,
	Profile,
	ProjectItem,
	SkillGroup
} from '#lib/types/portfolio.ts';

export const navItems: NavItem[] = [
	{ label: 'Home', href: '/' },
	{ label: 'About', href: '/about' },
	// { label: 'Experience', href: '/about#experience' },
	// { label: 'Skills', href: '/about#skills' },
	// { label: 'Education', href: '/about#education' },
	{ label: 'Projects', href: '/projects' },
	{ label: 'Contact', href: '/contact' }
];

export const profile: Profile = {
	avatarUrl: aaAvatar,
	cvUrl: '#about',
	numberPhone: '+84354069435',
	name: 'Luu Huu Duoc',
	nickname: 'Duke',
	displayName: 'Luu Huu Duoc',
	role: 'Software Developer',
	location: 'Vietnam',
	availability: 'Open to new opportunities',
	birthday: '2002-10-07',
	bio: [
		'Hello, I am Luu Huu Duoc — a software developer passionate about crafting clean user interfaces, smooth user experiences, and maintainable codebases built on Component-Based Architecture.',
		'I focus on developing web applications with TypeScript, SvelteKit / React, Tailwind CSS, and modern backend systems, with strong attention to scalability, reusability, and code quality.'
	],
	socials: [
		{
			label: 'GitHub',
			href: 'https://github.com/710coud710',
			icon: 'github',
			username: '@710coud710'
		},
		{
			label: 'LinkedIn',
			href: 'https://linkedin.com/in/luuhuuduoc',
			icon: 'linkedin',
			username: 'luuhuuduoc'
		},
		{
			label: 'Email',
			href: 'mailto:dduoc2002@gmail.com',
			icon: 'mail',
			username: 'dduoc2002@gmail.com'
		}
	]
};

export const skillGroups: SkillGroup[] = [
	{
		category: 'Frontend & UI',
		items: ['Svelte / SvelteKit', 'TypeScript', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Tailwind CSS']
	},
	{
		category: 'Backend & API',
		items: ['Node.js', 'RESTful API', 'PostgreSQL / SQL', 'Authentication & Security']
	},
	{
		category: 'Tools & Workflow',
		items: [
			'Git / GitHub',
			'Vite',
			'ESLint & Prettier',
			'Responsive Design',
			'Component Architecture'
		]
	}
];

export const experiences: ExperienceItem[] = [
	{
		role: 'Web Developer (Personal & Freelance Projects)',
		company: 'Independent / Open-Source Projects',
		period: '2024 — Present',
		location: 'Remote / Vietnam',
		description:
			'Designed and developed component-driven web applications with a focus on fast page loads and responsive cross-device UX.',
		achievements: [
			'Built standardized web foundations using SvelteKit, TypeScript, and Tailwind CSS.',
			'Applied Component-Based Architecture to cleanly separate data, business logic, and UI.',
			'Managed source code, linting/formatting workflows, and deployments via GitHub.'
		],
		technologies: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'GitHub']
	},
	{
		role: 'Web Development Intern / Collaborator',
		company: 'Product Development Team',
		period: '2023 — 2024',
		location: 'Vietnam',
		description:
			'Contributed to frontend feature development, API integration, and team collaboration to deliver production web interfaces.',
		achievements: [
			'Developed reusable UI components and improved mobile responsiveness.',
			'Participated in code reviews, bug fixing, and UI quality improvements.'
		],
		technologies: ['HTML/CSS', 'JavaScript', 'REST API', 'Git']
	}
];

export const projects: ProjectItem[] = [
	{
		title: 'Personal CV & Portfolio Web',
		description:
			'An online CV and personal portfolio website built with Component-Based Architecture on SvelteKit 3 + Tailwind CSS v4, featuring direct browser PDF printing.',
		role: 'Author & Architect',
		technologies: ['Svelte 5', 'SvelteKit', 'TypeScript', 'Tailwind CSS'],
		githubUrl: 'https://github.com/luuhuuduoc/aaaprofire',
		demoUrl: '/about',
		featured: true
	},
	{
		title: 'Task & Workflow Manager',
		description:
			'A Kanban-style personal task management application with visual status tracking, quick filtering, and synchronized storage.',
		role: 'Full-Stack Developer',
		technologies: ['TypeScript', 'SvelteKit', 'Node.js', 'Tailwind CSS'],
		githubUrl: 'https://github.com/luuhuuduoc/task-workflow-manager',
		featured: true
	},
	{
		title: 'Component UI Starter Kit',
		description:
			'A lightweight, customizable, and accessible UI component library designed as a clean starter foundation for modern web projects.',
		role: 'Author',
		technologies: ['Svelte 5', 'TypeScript', 'CSS'],
		githubUrl: 'https://github.com/luuhuuduoc/component-ui-starter'
	}
];

export const education: EducationItem[] = [
	{
		school: 'University / College of Information Technology',
		degree: 'B.Sc. in Software Engineering',
		period: '2020 — 2024',
		details:
			'Focused on web engineering, data structures & algorithms, and modern software architecture.'
	}
];
