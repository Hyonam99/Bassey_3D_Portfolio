import Experience from "./Experience";
import Tech from "./Tech";
import SelectedWork from "./SelectedWork";
import Projects from "./Projects";
import Certifications from "./Certifications";
import Contact, { Footer } from "./Contact";
import { StarsCanvas } from "./canvas";

// Everything below the first screen, loaded as its own chunk so the hero
// paints before this code has downloaded.
const BelowFold = () => (
	<>
		<Experience />
		<SelectedWork />
		<Tech />
		<Projects />
		<Certifications />
		<div className="relative z-0">
			<Contact />
			<StarsCanvas />
		</div>
		<Footer />
	</>
);

export default BelowFold;
