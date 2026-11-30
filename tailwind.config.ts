import type { Config } from "tailwindcss";

const c = (v: string) => `rgb(var(--${v}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: c("ink"),
        night: c("night"),
        plum: c("plum"),
        lilac: c("lilac"),
        mauve: c("mauve"),
        ivory: c("ivory"),
        bone: c("bone"),
        gold: c("gold"),
      },
      fontFamily: {
        serif: ["var(--f-serif)"],
        sans: ["var(--f-sans)"],
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
        film: "cubic-bezier(0.65, 0, 0.35, 1)",
      },
    },
  },
  plugins: [],
} satisfies Config;
