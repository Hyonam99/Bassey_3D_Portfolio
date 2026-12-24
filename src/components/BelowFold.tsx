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
		<div className="theme-light bg-primary">
			<Experience />
		</div>
		<div className="theme-dark bg-primary">
			<SelectedWork />
		</div>
		<div className="theme-light bg-primary">
			<Tech />
			<Projects />
			<Certifications />
		</div>
		<div className="relative z-0">
			<Contact />
			<StarsCanvas />
		</div>
		<Footer />
	</>
);

export default BelowFold;
