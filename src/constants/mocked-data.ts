import {
	javascript,
	typescript,
	docker,
	git,
	html,
	css,
	reactjs,
	redux,
	tailwind,
	nextjs,
	evergreen,
	jest,
	chakra,
	expo,
	carmpus,
	visionwell,
	aisha,
	tourMobile,
	trackAndTrace,
	malariadata,
} from "../assets";
import aiCareerEssentialsCert from "../assets/certificates/ai-career-essentials-certificate.webp";
import reactNativeCert from "../assets/certificates/react-native-certificate-udemy.webp";
import softSkillsCert from "../assets/certificates/hyonam_bassey_softskill_certificate.webp";
import hiitWebDesignCert from "../assets/certificates/HIIT-web-design-certificate.webp";
import wtmGdgCoachCert from "../assets/certificates/WTM-GDG-coach-certificate-Hyonam-Bassey.webp";
import wtmGdgMenteeFeedbackCert from "../assets/certificates/WTM-GDG-mentee-feedback-certificate.webp";
import tiidelabCoachCert from "../assets/certificates/tiidelab-coach-certificate.webp";
import tiidelabFrontendCert from "../assets/certificates/tiidelab-frontend-developer-certificate.webp";
import tiidelabVolunteerCert from "../assets/certificates/tiidelab-volunteer-certificate.webp";
import sproxilHackathonCert from "../assets/certificates/sproxil-hackathon-certificate.webp";
import stuternHackathonCert from "../assets/certificates/stutern-hackathon-certificate-Bassey-Hyonam-VictoR.webp";
import type {
	NavLink,
	Technology,
	ExperienceItem,
	Project,
	Certification,
} from "../types";

export const navLinks: NavLink[] = [
	{
		id: "about",
		title: "About",
	},
	{
		id: "work",
		title: "Work",
	},
	{
		id: "projects",
		title: "Projects",
	},
	{
		id: "certifications",
		title: "Certifications",
	},
	{
		id: "contact",
		title: "Contact",
	},
];

const technologies: Technology[] = [
	{
		name: "HTML 5",
		group: "Frontend",
		icon: html,
	},
	{
		name: "CSS 3",
		group: "Frontend",
		icon: css,
	},
	{
		name: "JavaScript",
		group: "Frontend",
		icon: javascript,
	},
	{
		name: "TypeScript",
		group: "Frontend",
		icon: typescript,
	},
	{
		name: "React JS",
		group: "Frontend",
		icon: reactjs,
	},
	{
		name: "React Native",
		group: "Mobile",
		icon: reactjs,
	},
	{
		name: "Expo",
		group: "Mobile",
		icon: expo,
	},
	{
		name: "Next JS",
		group: "Frontend",
		icon: nextjs,
	},
	{
		name: "Redux Toolkit",
		group: "State and data",
		icon: redux,
	},
	{
		name: "Tailwind CSS",
		group: "Frontend",
		icon: tailwind,
	},
	{
		name: "Chakra UI",
		group: "Frontend",
		icon: chakra,
	},
	{
		name: "Evergreen UI",
		group: "Frontend",
		icon: evergreen,
	},
	{
		name: "Jest & RTL",
		group: "Quality and delivery",
		icon: jest,
	},
	{
		name: "Git",
		group: "Quality and delivery",
		icon: git,
	},
	{
		name: "Docker",
		group: "Quality and delivery",
		icon: docker,
	},
];

const experiences: ExperienceItem[] = [
	{
		title: "Frontend Engineer",
		company_name: "Sproxil",
		icon: typescript,
		iconBg: "#E6DEDD",
		date: "Jan 2025 - Present | Lagos, Nigeria (Hybrid)",
		points: [
			"Lead technical direction across 9 products and manage 5 developers: UI/UX execution, code reviews, deployment pipelines and frontend architecture",
			"Lead frontend development of Sproxil Track & Trace: a custom React Native app running in kiosk mode on dedicated factory devices, plus a web portal for administration, with GS1 and NAFDAC integrations for end-to-end supply-chain traceability",
			"Visit client factories to train their teams on Track & Trace, map their supply-chain and manufacturing processes, and recommend how to use the scanner toolkit for traceability; bring that first-hand feedback back into the product",
			"Turn business requirements and PRDs into technical plans; take part in feature estimation and architecture decisions",
			"Led the frontend of an enterprise survey platform and built its first version, with advanced conditional logic, dynamic question flows, validations and branching rules",
			"Led the frontend of a call-center portal with integrated third-party calling and custom contact management, powered by survey-generated respondent data",
			"Migrated legacy codebases into maintainable, typed architectures with TypeScript and Redux",
			"Manage frontend repositories, mentor developers, and work with QA on edge-case testing of critical user journeys",
		],
	},
	{
		title: "Frontend Developer",
		company_name: "CodeBoulevard Systems",
		icon: typescript,
		iconBg: "#E6DEDD",
		date: "Apr 2023 - Dec 2024 | Germany (Remote)",
		points: [
			"Engineered Carmpus (carmpus.io), a performant, SEO-optimized learning management system, from the ground up with Next.js server-side rendering",
			"Introduced unit testing with Jest and React Testing Library",
			"Designed complex Redux state management patterns synchronizing user dashboards, course progress trackers and real-time notifications",
			"Integrated third-party APIs (Stripe, Paystack, Twilio) with backend developers for secure fintech and e-commerce data handling",
		],
	},
	{
		title: "Frontend Developer Intern",
		company_name: "TIIDELab",
		icon: javascript,
		iconBg: "#E6DEDD",
		date: "Apr 2022 - Dec 2022 | Lagos, Nigeria (Hybrid)",
		points: [
			"Designed and developed a crowdfunding platform in an intensive Agile environment, building intuitive donation flows and transparent campaign tracking with React.js",
			"Built responsive layouts for mobile, tablet and desktop, with attention to colour contrast and screen-reader support",
			"Engaged in data-driven user research and sprint planning, contributing to user personas that shaped core product features",
		],
	},
];

const projects: Project[] = [
	// TODO(owner): Track & Trace case study (problem, hardest decision, result).
	// The owner will send these notes; until then the card stays a summary.
	{
		name: "Sproxil Track & Trace",
		featured: true,
		role: "Frontend lead · on-site client rollout",
		description:
			"Anti-counterfeit traceability system: a kiosk-mode React Native app on dedicated factory devices, where operators commission serials, pack and ship products, plus an admin web portal, integrated with GS1 and NAFDAC. I also train client teams at their factories and map their supply chain and production process to recommend how they use the scanner toolkit.",
		tags: [
			{
				name: "React Native",
				color: "orange-text-gradient",
			},
			{
				name: "React.js",
				color: "green-text-gradient",
			},
			{
				name: "TypeScript",
				color: "pink-text-gradient",
			},
			{
				name: "Redux",
				color: "blue-text-gradient",
			},
		],
		image: trackAndTrace,
		imageAlt:
			"Sproxil Track & Trace sign-in screen beside the factory-device home screen with commission, packing and unpack services",
		internal: true,
		company: "Sproxil",
	},
	{
		name: "Enterprise Survey Platform",
		featured: true,
		role: "Frontend lead · built version one",
		description:
			"Survey builder for complex research: conditional logic, dynamic question flows, validation and branching rules. Version one runs Sproxil's internal data collection; version two is planned for public launch.",
		tags: [
			{
				name: "React.js",
				color: "orange-text-gradient",
			},
			{
				name: "TypeScript",
				color: "green-text-gradient",
			},
			{
				name: "Redux",
				color: "pink-text-gradient",
			},
		],
		internal: true,
		company: "Sproxil",
	},
	{
		name: "Tour Mobile",
		featured: true,
		role: "Built the entire customer app",
		description:
			"Consumer app for Tour, a Lagos marketplace for events, stays, places and car rentals. I built the whole React Native app for end users: onboarding, discovery, booking, payments, experiences and in-app ads. Live on the App Store and Google Play.",
		tags: [
			{
				name: "React Native",
				color: "orange-text-gradient",
			},
			{
				name: "iOS",
				color: "green-text-gradient",
			},
			{
				name: "Android",
				color: "pink-text-gradient",
			},
			{
				name: "Payments",
				color: "blue-text-gradient",
			},
		],
		platform: "iOS & Android",
		image: tourMobile,
		imageAlt:
			"Tour Mobile home screen with stays, rentals, events and Tour with AI, beside booking notifications",
		live_link: "https://thetourafrica.com/",
		links: [
			{
				label: "App Store",
				href: "https://apps.apple.com/ng/app/tour-mobile/id6768933580",
			},
			{
				label: "Google Play",
				href: "https://play.google.com/store/apps/details?id=com.tourafrica.tour",
			},
		],
	},
	{
		name: "Aisha",
		description:
			"AI health assistant on WhatsApp, giving people round-the-clock health guidance without downloading an app.",
		tags: [
			{
				name: "React.js",
				color: "orange-text-gradient",
			},
			{
				name: "TypeScript",
				color: "green-text-gradient",
			},
			{
				name: "Tailwind",
				color: "pink-text-gradient",
			},
			{
				name: "Framer Motion",
				color: "blue-text-gradient",
			},
		],
		image: aisha,
		live_link: "https://aisha.ng/",
	},
	{
		name: "Call Center Portal",
		role: "Frontend lead",
		description:
			"Gives support agents calling and contact management in one place, using respondent data from the survey platform to reach customers and resolve issues.",
		tags: [
			{
				name: "React.js",
				color: "orange-text-gradient",
			},
			{
				name: "TypeScript",
				color: "green-text-gradient",
			},
			{
				name: "REST APIs",
				color: "pink-text-gradient",
			},
		],
		internal: true,
		company: "Sproxil",
	},
	{
		name: "Carmpus",
		role: "Built from the ground up",
		description:
			"Learning hub combining computer-based testing (CBT) and LMS features, built with Next.js server-side rendering for speed and search visibility.",
		tags: [
			{
				name: "Next.js",
				color: "orange-text-gradient",
			},
			{
				name: "TypeScript",
				color: "green-text-gradient",
			},
			{
				name: "SCSS",
				color: "pink-text-gradient",
			},
			{
				name: "Evergreen UI",
				color: "blue-text-gradient",
			},
		],
		image: carmpus,
		live_link: "https://carmpus.io/",
	},
	// TODO(owner): add your role on Malaria Data.
	{
		name: "Malaria Data",
		description:
			"Sproxil's public malaria data site, giving health workers, researchers and the public access to published Power BI dashboards.",
		tags: [
			{
				name: "Next.js",
				color: "orange-text-gradient",
			},
			{
				name: "React Query",
				color: "green-text-gradient",
			},
			{
				name: "TypeScript",
				color: "pink-text-gradient",
			},
			{
				name: "Tailwind",
				color: "blue-text-gradient",
			},
		],
		image: malariadata,
		live_link: "https://www.malariadata.net/",
		company: "Sproxil",
	},
	{
		name: "Visionwell",
		description:
			"Online store for a contact-lens business, with real-time inventory and secure payments, designed around a short, one-step purchase journey.",
		tags: [
			{
				name: "React.js",
				color: "orange-text-gradient",
			},
			{
				name: "TypeScript",
				color: "green-text-gradient",
			},
			{
				name: "Tailwind",
				color: "pink-text-gradient",
			},
			{
				name: "Firebase",
				color: "blue-text-gradient",
			},
		],
		image: visionwell,
		source_code_link: "https://github.com/Hyonam99/oscwell-commerce",
		live_link: "https://oscwell-commerce.vercel.app/",
	},
];

const certifications: Certification[] = [
	{
		title: "Frontend Engineering",
		issuer: "HiiT · TIIDELab · Udemy",
		note: "Web Design (Distinction) · Junior Frontend Developer · React Native",
		status: "Certified",
		images: [hiitWebDesignCert, tiidelabFrontendCert, reactNativeCert],
	},
	{
		title: "Backend Engineering",
		issuer: "Udemy",
		status: "In progress",
	},
	{
		title: "Developer Coaching & Mentorship",
		issuer: "GDG Ilorin × Women Techmakers · TIIDELab",
		note: "WTM mentorship program cohort 2 · Coach & mentor, TIIDELab",
		status: "Certified",
		images: [tiidelabCoachCert, wtmGdgCoachCert, wtmGdgMenteeFeedbackCert],
	},
	{
		title: "Hackathon Participation",
		issuer: "Stutern Klusterthon 2023 · Sproxil Hackathon",
		note: "Frontend specialisation · solution pitch contribution",
		status: "Certified",
		images: [sproxilHackathonCert, stuternHackathonCert],
	},
	{
		title: "Career Essentials",
		issuer: "ALX",
		note: "Soft skills, AI essentials",
		status: "Certified",
		images: [aiCareerEssentialsCert, softSkillsCert],
	},
	{
		title: "Volunteering",
		issuer: "TIIDELab · ITF-NECA",
		note: "Volunteering Service Honors Award",
		status: "Certified",
		images: [tiidelabVolunteerCert],
	},
];

export { technologies, experiences, projects, certifications };
