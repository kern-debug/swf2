import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#F7FBFF",
        white: "#FFFFFF",
        "primary-blue": "#7EC8EE",
        "deep-blue": "#102A43",
        "soft-blue": "#EAF7FF",
        "border-blue": "#CDEEFF",
        "text-dark": "#111827",
        "text-muted": "#667085",
        "gold-star": "#FDB022",
        "success-green": "#12B76A",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};

export default config;
