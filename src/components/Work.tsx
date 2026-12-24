import { PiHeadset } from "react-icons/pi";
import Section from "./Section";
import { projects } from "../constants/mocked-data";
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
			<p className="mt-4 text-sm text-muted">
				Internal product{project.company ? ` at ${project.company}` : ""}, not
				publicly available.
			</p>
		) : null;
	}
	return (
		<p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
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
		<p className="font-serif text-lg text-accent" aria-hidden="true">
			{String(number).padStart(2, "0")}
		</p>
		<h3 className="mt-2 text-3xl leading-tight md:text-4xl">{project.name}</h3>
		{project.role && <p className="mt-2 text-sm text-muted">{project.role}</p>}
		<p className="mt-4 max-w-[60ch]">{project.description}</p>
		<p className="mt-4 text-sm text-muted">{project.tags.join(", ")}</p>
		<ProjectLinks project={project} />
	</div>
);

const Shot = ({ project, eager = false }: { project: Project; eager?: boolean }) =>
	project.image ? (
		<img
			src={project.image}
			alt={project.imageAlt ?? `${project.name} screenshot`}
			width={720}
			height={500}
			loading={eager ? "eager" : "lazy"}
			decoding="async"
			className="w-full rounded-[4px] border border-rule bg-surface object-cover"
		/>
	) : null;

export const SelectedWork = () => {
	const [lead, ...rest] = projects.filter((project) => project.featured);
	return (
		<Section id="projects" title="Selected work">
			<ol className="grid gap-16 md:gap-24">
				{lead && (
					<li className="grid items-start gap-8 md:grid-cols-12 md:gap-12">
						<div className="md:col-span-5">
							<CaseText project={lead} number={1} />
						</div>
						<div className="md:col-span-7">
							<Shot project={lead} eager />
						</div>
					</li>
				)}
				{rest.map((project, index) => (
					<li
						key={project.name}
						className={
							project.image
								? "grid items-start gap-8 md:grid-cols-12 md:gap-12"
								: "rounded-[4px] border border-rule bg-surface p-6 md:p-10"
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
					</li>
				))}
			</ol>
		</Section>
	);
};

export const OtherWork = () => {
	const others = projects.filter((project) => !project.featured);
	return (
		<Section title="More projects">
			<ul className="grid gap-x-12 gap-y-10 md:grid-cols-2">
				{others.map((project) => (
					<li key={project.name} className="flex gap-5 border-t border-rule pt-6">
						<div className="h-20 w-28 shrink-0 overflow-hidden rounded-[4px] border border-rule bg-surface">
							{project.image ? (
								<img
									src={project.image}
									alt=""
									width={112}
									height={80}
									loading="lazy"
									decoding="async"
									className="h-full w-full object-cover object-top"
								/>
							) : (
								<div className="flex h-full w-full items-center justify-center text-muted">
									<PiHeadset size={28} aria-hidden="true" />
								</div>
							)}
						</div>
						<div className="min-w-0">
							<h3 className="text-2xl leading-tight">
								{project.live_link ? (
									<a href={project.live_link} {...external} className="text-link">
										{project.name}
									</a>
								) : (
									project.name
								)}
							</h3>
							<p className="mt-1 text-sm text-muted">
								{[project.role, project.company].filter(Boolean).join(", ")}
							</p>
							<p className="mt-2 text-[15px]">{project.description}</p>
							{project.source_code_link && (
								<p className="mt-2 text-sm">
									<a
										href={project.source_code_link}
										{...external}
										aria-label={`${project.name}: source code`}
										className="text-link"
									>
										Source code
									</a>
								</p>
							)}
						</div>
					</li>
				))}
			</ul>
		</Section>
	);
};
