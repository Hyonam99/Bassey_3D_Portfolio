import { SelectedWork, OtherWork } from "./Work";
import Experience from "./Experience";
import About from "./About";
import Certifications from "./Certifications";
import Contact, { Footer } from "./Contact";

// Everything below the hero, loaded as its own chunk so the hero paints
// before this code has downloaded.
const BelowFold = () => (
	<>
		<SelectedWork />
		<OtherWork />
		<Experience />
		<About />
		<Certifications />
		<Contact />
		<Footer />
	</>
);

export default BelowFold;
