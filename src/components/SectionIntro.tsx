import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** Every section opens the same way: a small label that says what this is, then the heading. */
export function SectionIntro({ label, title, lede, id, light = false, className = "", action }: { label: string; title: ReactNode; lede?: ReactNode; id: string; light?: boolean; className?: string; action?: ReactNode }) {
  return (
    <div className={`grid12 gap-y-6 ${className}`}>
      <Reveal className="col-span-12 md:col-span-7">
        <p className={`t-label ${light ? "text-[#6b5fa0]" : "text-spot"}`}>{label}</p>
        <h2 id={id} className="t-head mt-5 max-w-[18ch]">{title}</h2>
      </Reveal>
      {lede || action ? (
        <Reveal delay={0.08} className="col-span-12 md:col-span-4 md:col-start-9 md:self-end">
          {lede ? <p className="t-body">{lede}</p> : null}
          {action ? <div className="mt-6">{action}</div> : null}
        </Reveal>
      ) : null}
    </div>
  );
}
