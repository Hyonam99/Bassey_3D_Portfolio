/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  mode: "jit",
  theme: {
    extend: {
      // Colours come from CSS variables so each band of the page can be
      // dark (.theme-dark, the default) or light (.theme-light).
      colors: {
        primary: "rgb(var(--c-primary) / <alpha-value>)",
        secondary: "rgb(var(--c-secondary) / <alpha-value>)",
        tertiary: "rgb(var(--c-tertiary) / <alpha-value>)",
        white: "rgb(var(--c-ink) / <alpha-value>)",
        soft: "rgb(var(--c-soft) / <alpha-value>)",
        line: "rgb(var(--c-line) / <alpha-value>)",
        accent: "rgb(var(--c-accent) / <alpha-value>)",
        mint: "rgb(var(--c-mint) / <alpha-value>)",
        "black-100": "rgb(var(--c-black-100) / <alpha-value>)",
        "black-200": "#090325",
        "white-100": "rgb(var(--c-soft) / <alpha-value>)",
      },
      boxShadow: {
        card: "0px 35px 120px -15px rgb(var(--c-shadow))",
      },
      screens: {
        xs: "450px",
      },
    },
  },
};
