export interface NavLink {
	id: string;
	title: string;
}

export interface SkillGroup {
	title: string;
	items: string[];
}

export interface ExperienceItem {
	title: string;
	company_name: string;
	date: string;
	location: string;
	points: string[];
}

export interface Project {
	name: string;
	description: string;
	tags: string[];
	/** Shown in Selected work at the top of the page. */
	featured?: boolean;
	image?: string;
	/** Describes the screenshot; defaults to "<name> screenshot". */
	imageAlt?: string;
	source_code_link?: string;
	live_link?: string;
	internal?: boolean;
	company?: string;
	/** One line on what the owner did, shown under the title. */
	role?: string;
	/** Shown on the tile when there is no screenshot, e.g. "iOS & Android". */
	platform?: string;
	/** Extra text links under the description, e.g. app store pages. */
	links?: ProjectLink[];
}

export interface ProjectLink {
	label: string;
	href: string;
}

export interface Certification {
	title: string;
	issuer: string;
	note?: string;
	status: "Certified" | "In progress";
	images?: string[];
}

