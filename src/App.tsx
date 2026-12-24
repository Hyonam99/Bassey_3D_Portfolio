import { lazy, Suspense, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";

const BelowFold = lazy(() => import("./components/BelowFold"));

// Sections below the fold load a moment after the first paint, so retry
// until the target exists before scrolling to it.
const scrollToHash = (hash: string, attempt = 0) => {
	const el = document.getElementById(decodeURIComponent(hash.slice(1)));
	if (el) {
		el.scrollIntoView({ behavior: "smooth" });
	} else if (attempt < 30) {
		setTimeout(() => scrollToHash(hash, attempt + 1), 100);
	}
};

const App = () => {
	const location = useLocation();

	useEffect(() => {
		if (location.hash) scrollToHash(location.hash);
	}, [location]);

	return (
		<div className="relative z-0 bg-primary">
			<a href="#main" className="skip-link">
				Skip to content
			</a>
			<Navbar />
			<main id="main" tabIndex={-1}>
				<Hero />
				<About />
				<Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
					<BelowFold />
				</Suspense>
			</main>
		</div>
	);
};

export default App;
