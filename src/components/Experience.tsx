import Section from "./Section";
import { experiences } from "../constants/mocked-data";

const Experience = () => (
	<Section id="work" title="Experience">
		<ol>
			{experiences.map((job) => (
				<li
					key={`${job.company_name}-${job.title}`}
					className="grid gap-4 border-t border-rule py-10 first:border-t-0 first:pt-0 md:grid-cols-12 md:gap-12"
				>
					<div className="text-sm md:col-span-4">
						<p className="tabular-nums">{job.date}</p>
						<p className="text-muted">{job.location}</p>
					</div>
					<div className="md:col-span-8">
						<h3 className="text-2xl leading-tight md:text-3xl">{job.title}</h3>
						<p className="mt-1 text-muted">{job.company_name}</p>
						<ul className="mt-5 max-w-[68ch] list-disc space-y-2.5 pl-5 marker:text-muted">
							{job.points.map((point) => (
								<li key={point}>{point}</li>
							))}
						</ul>
					</div>
				</li>
			))}
		</ol>
	</Section>
);

export default Experience;
