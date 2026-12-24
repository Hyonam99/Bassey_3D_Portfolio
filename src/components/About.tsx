import { motion } from "framer-motion";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";
import LayoutWrapper from "../Layout/LayoutWrapper";

const About = () => {
	return (
		<>
			<motion.div variants={textVariant()}>
				<p className={styles.sectionSubText}>Get to know me...</p>
				<h2 className={styles.sectionHeadText}>Introduction.</h2>
			</motion.div>

			<motion.p
				variants={fadeIn("", "", 0.1, 1)}
				className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
			>
				I&#39;m Bassey Hyonam Victor, a frontend engineer with 4+ years
				of experience who cares as much about why a feature exists as
				how it is built. I turn PRDs and business requirements into
				technical plans, help estimate and scope features, and ship
				complete products for web and mobile with React, Next.js, React
				Native, Expo and TypeScript.
				<br />
				<br />
				At Sproxil I lead technical direction across 9 products and
				manage a team of 5 developers. I lead the frontend of a
				supply-chain traceability platform, and I go to clients&#39; factories to train their teams,
				learn how their supply chain and production lines work, and
				recommend how to fit our scanner toolkit into them. The feedback
				I build from comes straight from the people using the product. I review code, mentor developers, and work closely with
				design, QA and backend teams. I&#39;m open to frontend and
				product engineering roles — remote with global teams, or on-site
				and hybrid in Lagos, Nigeria.
			</motion.p>
		</>
	);
};

export { About };
export default LayoutWrapper(About, "about");
// export default <LayoutWrapper idName='about'><About /></LayoutWrapper>
