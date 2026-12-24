import { lazy, Suspense, useEffect, useRef, useState } from "react";
import ErrorBoundary from "../ErrorBoundary";

// three.js, @react-three/fiber and drei live in a separate chunk that is only
// fetched when the 3D scene is about to scroll into view.
const Earth = lazy(() => import("./Earth"));
const Stars = lazy(() => import("./Stars"));

const useNearViewport = <T extends HTMLElement>(rootMargin = "400px") => {
	const ref = useRef<T>(null);
	// Browsers without IntersectionObserver just load the scene straight away.
	const [near, setNear] = useState(() => !("IntersectionObserver" in window));

	useEffect(() => {
		const el = ref.current;
		if (!el || near) return;
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((entry) => entry.isIntersecting)) {
					setNear(true);
					observer.disconnect();
				}
			},
			{ rootMargin }
		);
		observer.observe(el);
		return () => observer.disconnect();
	}, [near, rootMargin]);

	return { ref, near };
};

export const EarthCanvas = () => {
	const { ref, near } = useNearViewport<HTMLDivElement>();
	return (
		<div ref={ref} className="w-full h-full" aria-hidden="true">
			{near && (
				<ErrorBoundary fallback={null}>
					<Suspense fallback={null}>
						<Earth />
					</Suspense>
				</ErrorBoundary>
			)}
		</div>
	);
};

export const StarsCanvas = () => {
	const { ref, near } = useNearViewport<HTMLDivElement>();
	return (
		<div
			ref={ref}
			className="w-full h-auto absolute inset-0 z-[-1]"
			aria-hidden="true"
		>
			{near && (
				<ErrorBoundary fallback={null}>
					<Suspense fallback={null}>
						<Stars />
					</Suspense>
				</ErrorBoundary>
			)}
		</div>
	);
};
