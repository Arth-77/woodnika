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
        blanco: "#ffffff",
        hueso: "#f7f4ee",
        tinta: "#2e2016",
        machiche: {
          DEFAULT: "#5c2a1c",
          2: "#7a3a26",
        },
        chactevita: "#c99a5b",
        linea: "#e6ded0",
        muted: "#6b5b49",
      },
      fontFamily: {
        sans: ["var(--font-work-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
      },
      borderRadius: {
        wood: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
