import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import LayoutWrapper from "../Layout/LayoutWrapper";
import { slideIn } from "../utils/motion";
import { motion } from "framer-motion";
import { MdMailOutline } from "react-icons/md";
import { FaGithub } from "react-icons/fa";
import { BiLogoLinkedinSquare } from "react-icons/bi";

const Contact = () => {

  return (
		<div className="xl:mt-12 md:flex-row flex-col-reverse flex gap-10 overflow-hidden">
			<motion.div
				variants={slideIn("left", "tween", 0.2, 1)}
				className="flex-[0.75] bg-black-100 p-8 rounded-2xl"
			>
				<p className={styles.sectionSubText}>Get in touch</p>
				<h2 className={styles.sectionHeadText}>Contact.</h2>
				<p className="text-secondary mt-2">
					Open to frontend and product engineering roles — remote with
					global teams, or on-site and hybrid in Lagos, Nigeria.
				</p>
				<div className="flex flex-row flex-wrap justify-start gap-6 my-3">
					<a
						href="mailto:victorbassey767@gmail.com"
						aria-label="Email Bassey Hyonam Victor"
						title="Email"
						className="rounded-full bg-tertiary w-14 h-14 flex justify-center items-center shadow-sm shadow-secondary"
					>
						<MdMailOutline aria-hidden="true" className="w-[80%] h-[80%] rounded-full text-secondary" />
					</a>
					<a
						href="https://www.linkedin.com/in/hyonam-bassey-482191207"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="LinkedIn profile"
						title="LinkedIn"
						className="rounded-full bg-tertiary w-14 h-14 flex justify-center items-center shadow-sm shadow-secondary"
					>
						<BiLogoLinkedinSquare aria-hidden="true" className="w-[80%] h-[80%] rounded-full text-secondary" />
					</a>
					<a
						href="https://github.com/Hyonam99"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="GitHub profile"
						title="GitHub"
						className="rounded-full bg-tertiary w-14 h-14 flex justify-center items-center shadow-sm shadow-secondary"
					>
						<FaGithub aria-hidden="true" className="w-[80%] h-[80%] rounded-full text-secondary" />
					</a>
				</div>

				<div className="text-secondary mt-4">
					<p className="mb-2">
						<a href="mailto:victorbassey767@gmail.com" className="hover:text-white">
							victorbassey767@gmail.com
						</a>
					</p>
					<p>
						Call:{" "}
						<a href="tel:+2347079563898" className="hover:text-white">
							+234 707 956 3898
						</a>
						{" · "}WhatsApp:{" "}
						<a
							href="https://wa.me/2348180387593"
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-white"
						>
							+234 818 038 7593
						</a>
					</p>
				</div>
			</motion.div>

			<motion.div
				variants={slideIn("right", "tween", 0.2, 1)}
				className="xl:flex-1 xl:h-auto sm:h-[180px] sm:w-[250px] md:h-[320px] h-[140px] w-[120px] mx-auto my-0"
			>
				<EarthCanvas />
				<p className="relative left-1/2 -translate-x-1/2 w-max mt-2 text-center text-[11px] text-secondary">
					3D model:{" "}
					<a
						href="https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70"
						target="_blank"
						rel="noopener noreferrer"
						className="underline"
					>
						&ldquo;Stylized planet&rdquo; by cmzw
					</a>
					,{" "}
					<a
						href="https://creativecommons.org/licenses/by/4.0/"
						target="_blank"
						rel="noopener noreferrer"
						className="underline"
					>
						CC BY 4.0
					</a>
				</p>
			</motion.div>
		</div>
  );
};

export default LayoutWrapper(Contact, "contact");
