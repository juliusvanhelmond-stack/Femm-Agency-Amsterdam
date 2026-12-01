import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Img } from "./Img";

export const Arrow = () => (
  <svg viewBox="0 0 18 18" fill="none" aria-hidden className="h-4 w-4 shrink-0">
    <path d="M3 9h12M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Quiet text link with a small arrow: the default secondary call to action. */
export function TextLink({ to, href, children, className = "" }: { to?: string; href?: string; children: ReactNode; className?: string }) {
  const cls = `tlink ${className}`;
  if (href) return <a href={href} className={cls}>{children} <Arrow /></a>;
  return <Link to={to ?? "/"} className={cls}>{children} <Arrow /></Link>;
}

/** Section heading block: one small eyebrow, one heading, optional intro. Consistent everywhere. */
export function SectionHead({ eyebrow, title, intro, id, action, className = "" }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; id?: string; action?: ReactNode; className?: string }) {
  return (
    <Reveal className={`flex flex-col gap-6 md:flex-row md:justify-between ${action ? "md:items-end" : "md:items-start"} ${className}`}>
      <div className="max-w-[40rem]">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 id={id} className={`h2 ${eyebrow ? "mt-3" : ""}`}>{title}</h2>
        {intro ? <p className="body mt-4 opacity-80">{intro}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </Reveal>
  );
}

/* ───────────── calm motion helpers ───────────── */

const EASE = [0.22, 1, 0.36, 1] as const;

/** Rises in softly once, as it enters the viewport. */
export function Reveal({ children, delay = 0, y = 24, className, as = "div" }: { children: ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "p" | "figure" | "section" }) {
  const reduced = useReducedMotion();
  const C = motion[as];
  return (
    <C
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: reduced ? 0.2 : 0.9, delay: reduced ? 0 : delay, ease: EASE }}
    >
      {children}
    </C>
  );
}

/** A photograph that drifts slightly inside its frame while you scroll: depth without distraction. */
export function ParallaxImg({ id, sizes, className = "", priority, strength = 6 }: { id: string; sizes: string; className?: string; priority?: boolean; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);
  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`}>
      <motion.div className="absolute inset-[-8%]" style={reduced ? undefined : { y }}>
        <Img id={id} sizes={sizes} priority={priority} className="absolute inset-0" />
      </motion.div>
    </div>
  );
}
