import type { CSSProperties } from "react";

export interface NavLink {
	id: string;
	title: string;
}

export type TechGroup = "Frontend" | "Mobile" | "State and data" | "Quality and delivery";

export interface Technology {
	name: string;
	icon: string;
	group: TechGroup;
}

export interface ExperienceItem {
	title: string;
	company_name: string;
	icon: string;
	iconBg: CSSProperties["background"];
	date: string;
	points: string[];
}

export interface ProjectTag {
	name: string;
	color: string;
}

export interface Project {
	name: string;
	description: string;
	tags: ProjectTag[];
	/** Shown in Selected work; the rest go in the More projects slider. */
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

export interface ProjectCardProps extends Project {
	index: number;
}

export interface WindowSize {
	innerWidth: number;
	innerHeight: number;
}

export interface Certification {
	title: string;
	issuer: string;
	note?: string;
	status: "Certified" | "In progress";
	images?: string[];
}

export type MotionDirection = "left" | "right" | "up" | "down" | "";

export type MotionTransitionType = "spring" | "tween" | "keyframes" | "";
