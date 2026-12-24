import Section from "./Section";
import { skills } from "../constants/mocked-data";

const practices = [
	{
		title: "From requirements to plan",
		body: "I turn PRDs and business requirements into technical plans, help estimate and scope features, and ship complete products for web and mobile with React, Next.js, React Native, Expo and TypeScript.",
	},
	{
		title: "On the factory floor",
		body: "I go to clients' factories to train their teams, learn how their supply chain and production lines work, and recommend how to fit our scanner toolkit into them. The feedback I build from comes straight from the people using the product.",
	},
	{
		title: "Leading the team",
		body: "At Sproxil I lead technical direction across 9 products and manage 5 developers. I review code, mentor developers, and work closely with design, QA and backend teams.",
	},
];

const About = () => (
	<Section id="about" title="How I work">
		<p className="max-w-[30ch] font-serif text-3xl leading-snug md:text-[2.6rem] md:leading-[1.2]">
			I&#39;m a frontend engineer with 4+ years of experience who cares as
			much about <em>why</em> a feature exists as how it is built.
		</p>
		<div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-12">
			{practices.map((practice) => (
				<div key={practice.title}>
					<h3 className="font-sans text-base font-semibold">{practice.title}</h3>
					<p className="mt-3 text-muted">{practice.body}</p>
				</div>
			))}
		</div>

		<div className="mt-16 rounded-[4px] border border-rule bg-surface p-6 md:p-10">
			<h3 className="text-2xl">Tools</h3>
			<div className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
				{skills.map((group) => (
					<div key={group.title}>
						<h4 className="text-sm font-semibold">{group.title}</h4>
						<p className="mt-2 text-[15px] text-muted">{group.items.join(", ")}</p>
					</div>
				))}
			</div>
		</div>
	</Section>
);

export default About;
