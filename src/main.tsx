import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import App from "./App";
import "./index.css";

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
