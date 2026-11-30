import { useEffect, useRef, useState } from "react";

/** Hand-drawn marker strokes, drawn on when they come into view. Decorative only. */
const paths = {
  underline: "M3 14 C 60 4, 120 18, 190 9 S 300 6, 397 12",
  circle: "M210 8 C 120 -2, 18 14, 10 46 C 3 78, 120 92, 220 86 C 330 80, 396 60, 388 34 C 380 10, 300 2, 180 12",
  arrow: "M6 70 C 60 60, 120 30, 170 12 M150 6 L 172 12 L 160 32",
};

export function Scribble({ kind = "underline", className = "", color = "var(--c-spot)", width = 3 }: { kind?: keyof typeof paths; className?: string; color?: string; width?: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setOn(true), { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const vb = kind === "circle" ? "0 0 400 96" : kind === "arrow" ? "0 0 180 80" : "0 0 400 22";
  return (
    <svg ref={ref} aria-hidden viewBox={vb} preserveAspectRatio="none" className={`pointer-events-none overflow-visible ${className}`}>
      <path
        d={paths[kind]}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        pathLength={1}
        strokeDasharray="1"
        style={{ strokeDashoffset: on ? 0 : 1, transition: "stroke-dashoffset 1100ms cubic-bezier(0.65,0,0.35,1) 200ms" }}
      />
    </svg>
  );
}
