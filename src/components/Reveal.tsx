import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** Entrance for one element: rises with opacity, once, as it enters the viewport. */
export function Reveal({ children, delay = 0, y = 16, className, as = "div" }: { children: ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "p" | "figure" | "h2" | "span" }) {
  const reduced = useReducedMotion();
  const C = motion[as];
  return (
    <C
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: reduced ? 0.2 : 0.8, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </C>
  );
}

/**
 * Headline that settles in as one calm block: a short fade and a small rise, once. Lines stay separate
 * blocks so the typographic line breaks hold, but they move together instead of one after another.
 */
export function MaskLines({ lines, className = "", delay = 0, as = "h2", id }: { lines: ReactNode[]; className?: string; delay?: number; as?: "h1" | "h2"; id?: string }) {
  const reduced = useReducedMotion();
  const H = motion[as];
  return (
    <H
      id={id}
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -5% 0px" }}
      transition={{ duration: reduced ? 0.2 : 0.8, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {lines.map((l, i) => (
        <span key={i} className="block">{l}</span>
      ))}
    </H>
  );
}

export const Arrow = () => (
  <svg className="arrow" viewBox="0 0 18 18" fill="none" aria-hidden>
    <path d="M3 9h12M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
