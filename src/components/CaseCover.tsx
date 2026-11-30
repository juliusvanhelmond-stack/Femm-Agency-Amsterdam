import { Img } from "./Img";
import type { Case } from "../content/cases";

/** A venue photograph when one exists; otherwise a typographic cover with the client's own words. */
export function CaseCover({ c, sizes, className = "", priority, zoom }: { c: Case; sizes: string; className?: string; priority?: boolean; zoom?: boolean }) {
  if (c.cover) return <Img id={c.cover} sizes={sizes} priority={priority} className={`absolute inset-0 ${className}`} imgClassName={`cover transition-transform duration-[1200ms] ease-[cubic-bezier(.19,1,.22,1)] group-hover:scale-[1.05] motion-reduce:!scale-100 ${zoom ? "scale-[1.05]" : ""}`} />;
  return (
    <div className={`absolute inset-0 flex flex-col justify-between bg-plum p-[9%] text-ivory ${className}`}>
      <p className="label text-gold">{c.categoryLabel}</p>
      <div>
        <p className="text-[clamp(22px,2vw,32px)] font-medium leading-[1.25] tracking-[-0.015em] text-lilac">“{c.quote.text}”</p>
        <p className="small mt-4 text-ivory/70">{c.quote.by}</p>
      </div>
    </div>
  );
}
