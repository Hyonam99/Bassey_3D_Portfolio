import { lazy, Suspense, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ErrorBoundary from "./components/ErrorBoundary";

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
		<>
			<a href="#main" className="skip-link">
				Skip to content
			</a>
			<Navbar />
			<main id="main" tabIndex={-1}>
				<Hero />
				<ErrorBoundary
					fallback={
						<p className="mx-auto max-w-page px-6 py-16 text-muted md:px-10">
							The rest of this page didn&#39;t load.{" "}
							<a href="/" className="text-link">
								Reload the page
							</a>
						</p>
					}
				>
					<Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
						<BelowFold />
					</Suspense>
				</ErrorBoundary>
			</main>
		</>
	);
};

export default App;
