import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "rgb(var(--rgb-midnight) / <alpha-value>)",
        night: "rgb(var(--rgb-night) / <alpha-value>)",
        lilac: "rgb(var(--rgb-lilac) / <alpha-value>)",
        ivory: "rgb(var(--rgb-ivory) / <alpha-value>)",
        paper: "rgb(var(--rgb-paper) / <alpha-value>)",
        spot: "rgb(var(--rgb-spot) / <alpha-value>)",
        mauve: "rgb(var(--rgb-mauve) / <alpha-value>)",
        violet: "rgb(141 109 196 / <alpha-value>)",
        ink: "rgb(var(--rgb-midnight) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--f-display)"],
        ornament: ["var(--f-ornament)"],
        text: ["var(--f-text)"],
      },
    },
  },
  plugins: [],
} satisfies Config;
