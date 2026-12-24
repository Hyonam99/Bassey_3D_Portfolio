import { styles } from "../styles";

const Hero = () => {
	return (
		<section className="w-full mx-auto">
			<div
				className={`${styles.paddingX} max-w-7xl mx-auto flex flex-row items-start gap-5`}
			>
				<div className="flex flex-col justify-center items-center mt-5">
					<div className="w-5 h-5 rounded-full bg-[#915eff]" />
					<div className="w-1 sm:h-60 h-30 violet-gradient" />
				</div>

				<div>
					<h1 className={`${styles.heroHeadText} text-white`}>
						Hi, I&#39;m{" "}
						<span className="text-[#915eff]">Hyonam</span>
					</h1>
					<p className="mb-2 text-white text-[20px] sm:text-[24px] font-bold max-w-3xl">
						Product &amp; business-minded frontend engineer.
					</p>
					<p className="mb-5 text-secondary text-[17px] max-w-3xl leading-[28px]">
						I build supply-chain, health and marketplace products for
						web and mobile, from GS1 and NAFDAC traceability to a React
						Native booking app, and I work from the business problem
						to the shipped product. At Sproxil I lead technical
						direction across 9 products and manage 5 developers.
						Based in Lagos, Nigeria, working with teams worldwide.
					</p>

					<div className="flex flex-wrap justify-start gap-4 items-center">
						<a
							href="#projects"
							className="bg-[#7f4ff0] hover:bg-[#6d3fe0] transition-colors py-2 px-6 mt-1 w-fit text-white font-bold rounded-lg text-center"
						>
							See my work
						</a>
						<a
							href="/resume/Bassey-Hyonam-Frontend-Resume.pdf"
							target="_blank"
							rel="noreferrer"
							className="bg-[#1d1836] py-2 px-6 mt-1 w-fit
            text-white font-bold rounded-lg text-center"
							download
						>
							Download resume
						</a>
						<a
							href="https://www.linkedin.com/in/hyonam-bassey-482191207"
							target="_blank"
							rel="noopener noreferrer"
							className="mt-1 text-white underline"
						>
							LinkedIn
						</a>
						<a
							href="https://github.com/Hyonam99"
							target="_blank"
							rel="noopener noreferrer"
							className="mt-1 text-white underline"
						>
							GitHub
						</a>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Hero;
