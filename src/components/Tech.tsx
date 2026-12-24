import { motion } from "framer-motion";
import LayoutWrapper from "../Layout/LayoutWrapper";
import { technologies } from "../constants/mocked-data";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";
import type { TechGroup } from "../types";

const groups: TechGroup[] = ["Frontend", "Mobile", "State and data", "Quality and delivery"];

const Tech = () => (
	<>
		<motion.div variants={textVariant()}>
			<p className={styles.sectionSubText}>What I work with</p>
			<h2 className={styles.sectionHeadText}>Stack.</h2>
		</motion.div>

		<motion.div
			variants={fadeIn("up", "spring", 0.1, 0.6)}
			className="mt-10 grid gap-x-12 gap-y-8 rounded-2xl border border-line bg-tertiary p-6 sm:grid-cols-2 md:p-10"
		>
			{groups.map((group) => (
				<div key={group}>
					<h3 className="text-[15px] font-bold text-white">{group}</h3>
					<ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-3">
						{technologies
							.filter((technology) => technology.group === group)
							.map((technology) => (
								<li
									key={technology.name}
									className="flex items-center gap-2 whitespace-nowrap text-[15px] text-secondary"
								>
									<span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-line bg-[#f3f1ff]">
										<img
											src={technology.icon}
											alt=""
											width={18}
											height={18}
											loading="lazy"
											decoding="async"
											className="h-[18px] w-[18px] object-contain"
										/>
									</span>
									{technology.name}
								</li>
							))}
					</ul>
				</div>
			))}
		</motion.div>
	</>
);

export default LayoutWrapper(Tech, "stack");
