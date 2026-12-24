import { motion } from "framer-motion";
import LayoutWrapper from "../Layout/LayoutWrapper";
import { projects } from "../constants/mocked-data";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";
import type { Project } from "../types";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const ProjectLinks = ({ project }: { project: Project }) => {
	const links = [
		...(project.live_link ? [{ label: "Visit site", href: project.live_link }] : []),
		...(project.links ?? []),
		...(project.source_code_link
			? [{ label: "Source code", href: project.source_code_link }]
			: []),
	];
	if (links.length === 0) {
		return project.internal ? (
			<p className="mt-4 text-[14px] text-secondary">
				Internal product{project.company ? ` at ${project.company}` : ""}, not
				publicly available.
			</p>
		) : null;
	}
	return (
		<p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
			{links.map((link) => (
				<a
					key={link.href}
					href={link.href}
					{...external}
					aria-label={`${project.name}: ${link.label}`}
					className="text-link"
				>
					{link.label}
				</a>
			))}
		</p>
	);
};

const CaseText = ({ project, number }: { project: Project; number: number }) => (
	<div>
		<p className="text-[18px] font-bold text-[#915eff]" aria-hidden="true">
			{String(number).padStart(2, "0")}
		</p>
		<h3 className="mt-1 text-[28px] font-bold leading-tight text-white md:text-[34px]">
			{project.name}
		</h3>
		{project.role && (
			<p className="mt-2 text-[14px] text-secondary">{project.role}</p>
		)}
		<p className="mt-4 max-w-[60ch] text-[16px] leading-[28px] text-[#dfd9ff]">
			{project.description}
		</p>
		<p className="mt-4 text-[14px] text-secondary">
			{project.tags.map((tag) => tag.name).join(", ")}
		</p>
		<ProjectLinks project={project} />
	</div>
);

const Shot = ({ project }: { project: Project }) =>
	project.image ? (
		<img
			src={project.image}
			alt={project.imageAlt ?? `${project.name} screenshot`}
			width={720}
			height={500}
			loading="lazy"
			decoding="async"
			className="w-full rounded-2xl border border-[#2a2550] object-cover"
		/>
	) : null;

const SelectedWork = () => {
	const [lead, ...rest] = projects.filter((project) => project.featured);
	return (
		<>
			<motion.div variants={textVariant()}>
				<p className={styles.sectionSubText}>What I have built...</p>
				<h2 className={styles.sectionHeadText}>Selected work.</h2>
			</motion.div>

			<ol className="mt-14 grid gap-16 md:gap-24">
				{lead && (
					<motion.li
						variants={fadeIn("up", "spring", 0.1, 0.6)}
						className="grid items-start gap-8 md:grid-cols-12 md:gap-12"
					>
						<div className="md:col-span-5">
							<CaseText project={lead} number={1} />
						</div>
						<div className="md:col-span-7">
							<Shot project={lead} />
						</div>
					</motion.li>
				)}
				{rest.map((project, index) => (
					<motion.li
						key={project.name}
						variants={fadeIn("up", "spring", 0.1, 0.6)}
						className={
							project.image
								? "grid items-start gap-8 md:grid-cols-12 md:gap-12"
								: "rounded-2xl border border-[#2a2550] bg-tertiary p-6 md:p-10"
						}
					>
						{project.image ? (
							<>
								<div className="md:order-2 md:col-span-5">
									<CaseText project={project} number={index + 2} />
								</div>
								<div className="md:order-1 md:col-span-7">
									<Shot project={project} />
								</div>
							</>
						) : (
							<div className="md:max-w-[70%]">
								<CaseText project={project} number={index + 2} />
							</div>
						)}
					</motion.li>
				))}
			</ol>
		</>
	);
};

export default LayoutWrapper(SelectedWork, "projects");
