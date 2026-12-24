import { motion } from "framer-motion";
import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import LayoutWrapper from "../Layout/LayoutWrapper";
import { slideIn } from "../utils/motion";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const details = [
	{ label: "Phone", text: "+234 707 956 3898", href: "tel:+2347079563898" },
	{ label: "WhatsApp", text: "+234 818 038 7593", href: "https://wa.me/2348180387593", external: true },
	{ label: "LinkedIn", text: "hyonam-bassey", href: "https://www.linkedin.com/in/hyonam-bassey-482191207", external: true },
	{ label: "GitHub", text: "Hyonam99", href: "https://github.com/Hyonam99", external: true },
	{ label: "CV", text: "Download (PDF)", href: "/resume/Bassey-Hyonam-Frontend-Resume.pdf" },
];

const Contact = () => (
	<div className="grid items-center gap-12 overflow-hidden md:grid-cols-12">
		<motion.div variants={slideIn("left", "tween", 0.2, 1)} className="md:col-span-7">
			<p className={styles.sectionSubText}>Get in touch</p>
			<h2 className={styles.sectionHeadText}>Contact.</h2>
			<p className="mt-6 max-w-[24ch] text-[28px] font-bold leading-tight text-white md:text-[36px]">
				Open to frontend and product engineering roles.
			</p>
			<p className="mt-4 max-w-[52ch] text-secondary">
				Remote with global teams, or on-site and hybrid in Lagos, Nigeria.
			</p>
			<p className="mt-8">
				<a
					href="mailto:victorbassey767@gmail.com"
					className="text-link break-all text-[22px] font-bold md:text-[28px]"
				>
					victorbassey767@gmail.com
				</a>
			</p>
			<dl className="mt-8 grid max-w-md grid-cols-[auto_1fr] gap-x-8 gap-y-2 text-[15px]">
				{details.map((item) => (
					<div key={item.label} className="contents">
						<dt className="text-secondary">{item.label}</dt>
						<dd>
							<a
								href={item.href}
								{...(item.external ? external : {})}
								className="text-link"
							>
								{item.text}
							</a>
						</dd>
					</div>
				))}
			</dl>
		</motion.div>

		<motion.div variants={slideIn("right", "tween", 0.2, 1)} className="md:col-span-5">
			<div className="mx-auto h-[260px] w-full max-w-[420px] md:h-[380px]">
				<EarthCanvas />
			</div>
			<p className="mt-2 text-center text-[11px] text-secondary">
				3D model:{" "}
				<a
					href="https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70"
					{...external}
					className="underline"
				>
					&ldquo;Stylized planet&rdquo; by cmzw
				</a>
				,{" "}
				<a href="https://creativecommons.org/licenses/by/4.0/" {...external} className="underline">
					CC BY 4.0
				</a>
			</p>
		</motion.div>
	</div>
);

export const Footer = () => (
	<footer className={`${styles.paddingX} mx-auto max-w-7xl`}>
		<div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#2a2550] py-8 text-[14px] text-secondary">
			<p>&copy; {new Date().getFullYear()} Bassey Hyonam Victor</p>
			<a href="#main" className="text-link">
				Back to top
			</a>
		</div>
	</footer>
);

export default LayoutWrapper(Contact, "contact");
