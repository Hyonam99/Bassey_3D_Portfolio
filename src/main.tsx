import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import App from "./App";
import "./index.css";

// After a new deploy, a tab opened earlier asks for code files that no longer
// exist. Reload once to pick up the new build instead of failing.
window.addEventListener("vite:preloadError", (event) => {
	const key = "reloaded-for-new-build";
	if (sessionStorage.getItem(key)) return;
	sessionStorage.setItem(key, "1");
	event.preventDefault();
	window.location.reload();
});

const rootElement = document.getElementById("root");

if (!rootElement) {
	throw new Error("Root element with id 'root' not found");
}

ReactDOM.createRoot(rootElement).render(
	<React.StrictMode>
		<MotionConfig reducedMotion="user">
			<BrowserRouter>
				<App />
			</BrowserRouter>
		</MotionConfig>
	</React.StrictMode>
);
