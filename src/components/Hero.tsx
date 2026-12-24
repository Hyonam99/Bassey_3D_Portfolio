import type { ReactNode } from "react";
import { BsArrowDown, BsArrowUpRight } from "react-icons/bs";
import { styles } from "../styles";

const RESUME = "/resume/Bassey-Hyonam-Frontend-Resume.pdf";

// The band of violet bars along the bottom of the hero: the labelled bars are
// the hero's links, the plain circles and square are decoration.
const Bar = ({
	href,
	children,
	icon,
	shape = "pill",
	className = "",
	external = false,
}: {
	href: string;
	children: ReactNode;
	icon: ReactNode;
	shape?: "pill" | "rect";
	className?: string;
	external?: boolean;
}) => (
	<a
		href={href}
		{...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
		className={`hero-bar group flex h-12 items-center justify-between gap-3 bg-[#915eff] px-5 font-mono text-[13px] font-bold uppercase tracking-[0.06em] text-[#050816] transition-colors hover:bg-[#ab85ff] sm:h-14 sm:text-[14px] ${
			shape === "pill" ? "rounded-l-md rounded-r-full" : "rounded-md"
		} ${className}`}
	>
		{children}
		<span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">
			{icon}
		</span>
	</a>
);

const Dot = ({ className = "" }: { className?: string }) => (
	<span aria-hidden="true" className={`hidden h-14 w-14 bg-[#915eff] sm:block ${className}`} />
);

const Hero = () => (
	<section
		aria-labelledby="hero-heading"
		className="relative isolate flex min-h-[calc(100dvh-88px)] flex-col overflow-hidden"
	>
		<div aria-hidden="true" className="hero-smoke pointer-events-none absolute inset-0 -z-10" />

		<div className={`${styles.paddingX} mx-auto flex w-full max-w-7xl flex-1 flex-col pt-10 pb-8 sm:pb-12`}>
			<div className="mt-auto grid gap-5 font-mono text-[13px] uppercase leading-[1.6] tracking-[0.04em] text-white sm:grid-cols-2 sm:text-[14px]">
				<p className="max-w-[32ch] font-mono">
					Leading technical direction across 9 products and 5 developers
					at Sproxil.
				</p>
				<p className="max-w-[32ch] font-mono sm:justify-self-end sm:text-right">
					Lagos, Nigeria. Building with teams worldwide.
				</p>
			</div>

			<div className="mt-10 md:mt-16">
				<h1
					id="hero-heading"
					className="text-[54px] font-black leading-[0.95] tracking-[-0.02em] text-white xs:text-[68px] sm:text-[96px] lg:text-[128px]"
				>
					Hi, I&#39;m <span className="text-[#915eff]">Hyonam</span>
				</h1>
				<p className="mt-4 max-w-3xl text-[20px] font-bold text-[#dfd9ff] sm:text-[28px]">
					Product &amp; business-minded frontend engineer.
				</p>
			</div>

			<nav aria-label="Quick links" className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:grid-cols-12 sm:gap-4">
				<Bar href="#projects" icon={<BsArrowDown size={18} />} className="col-span-2 sm:col-span-6">
					See my work
				</Bar>
				<div className="hidden items-center sm:col-span-3 sm:flex">
					<Dot className="rounded-full" />
				</div>
				<Bar href={RESUME} icon={<BsArrowDown size={18} />} className="col-span-2 sm:col-span-3">
					Download CV
				</Bar>

				<Bar
					href="https://www.linkedin.com/in/hyonam-bassey-482191207"
					external
					icon={<BsArrowUpRight size={16} />}
					className="sm:col-span-6"
				>
					LinkedIn
				</Bar>
				<Bar
					href="https://github.com/Hyonam99"
					external
					shape="rect"
					icon={<BsArrowUpRight size={16} />}
					className="sm:col-span-4"
				>
					GitHub
				</Bar>
				<div className="hidden items-center sm:col-span-1 sm:flex">
					<Dot className="rounded-md" />
				</div>
				<div className="hidden items-center justify-end sm:col-span-1 sm:flex">
					<Dot className="rounded-full" />
				</div>
			</nav>
		</div>
	</section>
);

export default Hero;
