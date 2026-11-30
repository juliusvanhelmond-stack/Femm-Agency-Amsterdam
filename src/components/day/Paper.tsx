import type { CSSProperties, ReactNode } from "react";
import { Img } from "../Img";

/** A strip of tape, slightly crooked. */
export function Tape({ className = "", rotate = -4 }: { className?: string; rotate?: number }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute z-10 block h-[22px] w-[86px] bg-[rgb(var(--rgb-lilac)/0.55)] mix-blend-multiply ${className}`}
      style={{ transform: `rotate(${rotate}deg)`, clipPath: "polygon(2% 0, 98% 6%, 100% 92%, 0 100%, 3% 50%)" }}
    />
  );
}

/** A printed photo pinned to the board. */
export function Polaroid({
  id,
  note,
  rotate = 0,
  className = "",
  sizes = "320px",
  children,
  style,
  priority,
}: {
  id?: string;
  note?: string;
  rotate?: number;
  className?: string;
  sizes?: string;
  children?: ReactNode;
  style?: CSSProperties;
  priority?: boolean;
}) {
  return (
    <figure
      className={`polaroid relative bg-[#fbfaf7] p-[4%] pb-0 ${className}`}
      style={{ transform: `rotate(${rotate}deg)`, ...style }}
    >
      <Tape className="-top-[11px] left-1/2 -translate-x-1/2" rotate={rotate > 0 ? -5 : 4} />
      <div className="relative aspect-square overflow-hidden bg-night">
        {children ?? (id ? <Img id={id} sizes={sizes} priority={priority} className="absolute inset-0" imgClassName="media-cover photo-print" /> : null)}
      </div>
      <figcaption className="t-grace flex min-h-[3.2em] items-center px-1 text-[clamp(15px,1.25vw,19px)] text-ink">{note}</figcaption>
    </figure>
  );
}

/** A torn note in FEMM's own words. */
export function Note({ children, rotate = 0, className = "", tone = "paper" }: { children: ReactNode; rotate?: number; className?: string; tone?: "paper" | "lilac" | "gold" }) {
  const bg = tone === "lilac" ? "bg-lilac" : tone === "gold" ? "bg-spot" : "bg-[#fbfaf7]";
  return (
    <p className={`note relative px-5 py-4 text-ink ${bg} ${className}`} style={{ transform: `rotate(${rotate}deg)` }}>
      <Tape className="-top-[10px] left-6" rotate={-6} />
      <span className="t-grace block text-[clamp(18px,1.5vw,24px)] leading-snug">{children}</span>
    </p>
  );
}
