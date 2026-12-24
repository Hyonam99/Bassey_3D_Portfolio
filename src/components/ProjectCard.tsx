import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";
import { AiOutlineGithub, AiOutlineLink } from "react-icons/ai";
import { PiBuildings, PiDeviceMobile } from "react-icons/pi";
import type { ProjectCardProps } from "../types";

const ProjectCard = ({
	index,
	name,
	description,
	tags,
	image,
	imageAlt,
	source_code_link,
	live_link,
	internal,
	company,
	role,
	platform,
	links,
}: ProjectCardProps) => {
	const TileIcon = platform ? PiDeviceMobile : PiBuildings;
	const tileLabel = platform ?? `Internal${company ? ` · ${company}` : ""}`;
	return (
		<motion.div variants={fadeIn("up", "spring", Math.min(index, 3) * 0.15, 0.6)}>
			<section
				className="bg-tertiary p-5 rounded-2xl sm:w-full md:w-[346px] min-h-[482px]"
				// options={{ max: 45, scale: 1, speed: 450 }}
			>
				<div className="relative w-full h-[240px]">
					{image ? (
						<img
							src={image}
							alt={imageAlt ?? `${name} screenshot`}
							width={346}
							height={240}
							loading="lazy"
							decoding="async"
							className="w-full h-full object-cover rounded-2xl object-center"
						/>
					) : (
						<div className="w-full h-full rounded-2xl bg-primary border border-[#2a2550] flex flex-col justify-center items-center gap-3">
							<TileIcon size={44} className="text-secondary" aria-hidden="true" />
							<p className="text-secondary text-[12px] uppercase tracking-widest m-0">
								{tileLabel}
							</p>
						</div>
					)}
					<div className="absolute inset-0 flex flex-col justify-start items-end mt-3 mr-3 card-img_hover gap-1">
						{internal ? (
							<span className="text-[10px] uppercase tracking-widest px-2 py-1 rounded border text-[#00cea8] border-[#00cea8] bg-primary">
								Proprietary
							</span>
						) : (
							<>
								{source_code_link && (
									<a
										href={source_code_link}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={`${name} source code on GitHub`}
										title={`${name} source code on GitHub`}
										className="black-gradient w-9 h-9 rounded-full flex justify-center items-center cursor-pointer"
									>
										<AiOutlineGithub size={24} aria-hidden="true" />
									</a>
								)}
								{live_link && (
									<a
										href={live_link}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={`Open ${name} live site`}
										title={`Open ${name} live site`}
										className="black-gradient w-9 h-9 rounded-full flex justify-center items-center cursor-pointer"
									>
										<AiOutlineLink size={24} aria-hidden="true" />
									</a>
								)}
							</>
						)}
					</div>
				</div>

				<div className="mt-4">
					{live_link ? (
						<a
							href={live_link}
							target="_blank"
							rel="noopener noreferrer"
							className="text-white font-bold text-[22px] underline"
						>
							{name}
						</a>
					) : (
						<h3 className="text-white font-bold text-[22px]">
							{name}
						</h3>
					)}
					{role && (
						<p className="text-[#915eff] text-[13px] font-bold uppercase tracking-wider mt-1 m-0">
							{role}
						</p>
					)}
					<p className="text-secondary text-[14px] mt-2">
						{description}
					</p>
					{links && links.length > 0 && (
						<p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[14px]">
							{links.map((link) => (
								<a
									key={link.href + link.label}
									href={link.href}
									target="_blank"
									rel="noopener noreferrer"
									className="text-white underline"
								>
									{link.label}
								</a>
							))}
						</p>
					)}
				</div>
				<div className="mt-4 flex flex-wrap gap-2">
					{tags.map((tag) => (
						<p
							key={tag.name}
							className={`text-[14px] ${tag.color}`}
						>
							{tag.name}
						</p>
					))}
				</div>
			</section>
		</motion.div>
	);
};

export default ProjectCard;
