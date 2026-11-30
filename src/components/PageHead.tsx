import type { ReactNode } from "react";
import { MaskLines, Reveal } from "./Reveal";

/** Opening of every sub page: label, a large serif title and one sentence. */
export function PageHead({ label, title, lede, children }: { label: string; title: ReactNode[]; lede?: ReactNode; children?: ReactNode }) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden bg-ink pb-[clamp(64px,8vw,120px)] pt-[clamp(150px,16vw,220px)]">
      <div className="wrap">
        <p className="label text-gold">{label}</p>
        <MaskLines as="h1" id="page-title" className="h-xl mt-6 max-w-[14ch]" lines={title} />
        {lede ? <Reveal delay={0.2} className="mt-8 max-w-[52ch]"><p className="lead text-ivory/85">{lede}</p></Reveal> : null}
        {children}
      </div>
    </section>
  );
}
