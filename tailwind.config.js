/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			// Colours are CSS variables (src/index.css) so light and dark mode
			// follow the visitor's system setting.
			colors: {
				paper: "var(--paper)",
				surface: "var(--surface)",
				ink: "var(--ink)",
				muted: "var(--muted)",
				rule: "var(--rule)",
				accent: "var(--accent)",
			},
			fontFamily: {
				serif: ['"EB Garamond"', "Georgia", "serif"],
				sans: ["Geist", "system-ui", "sans-serif"],
			},
			maxWidth: {
				page: "72rem",
			},
			screens: {
				xs: "450px",
			},
		},
	},
};
