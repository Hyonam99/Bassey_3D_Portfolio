import { PiArrowDown } from "react-icons/pi";

const Hero = () => (
	<section
		id="top"
		aria-labelledby="hero-heading"
		className="mx-auto max-w-page px-6 md:px-10 pt-14 pb-12 md:pt-24 md:pb-16"
	>
		<p className="text-sm text-muted">
			Bassey Hyonam Victor. Lagos, Nigeria, working with teams worldwide.
		</p>
		<h1
			id="hero-heading"
			className="mt-6 text-[2.6rem] leading-[1.06] tracking-[-0.02em] sm:text-6xl lg:text-7xl"
		>
			Product &amp; <span className="whitespace-nowrap">business-minded</span>{" "}
			frontend engineer.
		</h1>
		<p className="mt-6 max-w-[54ch] text-lg text-muted md:text-xl">
			I lead technical direction across 9 products and 5 developers at
			Sproxil, from factory-floor traceability to booking apps.
		</p>
		<div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
			<a
				href="#projects"
				className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-accent active:scale-[0.98]"
			>
				See my work
				<PiArrowDown size={16} aria-hidden="true" />
			</a>
			<a href="/resume/Bassey-Hyonam-Frontend-Resume.pdf" className="text-link text-sm">
				Download CV
			</a>
			<a
				href="https://www.linkedin.com/in/hyonam-bassey-482191207"
				target="_blank"
				rel="noopener noreferrer"
				className="text-link text-sm"
			>
				LinkedIn
			</a>
			<a
				href="https://github.com/Hyonam99"
				target="_blank"
				rel="noopener noreferrer"
				className="text-link text-sm"
			>
				GitHub
			</a>
		</div>
	</section>
);

export default Hero;
