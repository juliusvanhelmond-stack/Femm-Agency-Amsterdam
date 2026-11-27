import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** Opening of a sub page: one large heading and one sentence, on the brand's midnight ground. */
export function PageHead({ title, lede, children, id = "page-title" }: { title: ReactNode; lede?: ReactNode; children?: ReactNode; id?: string }) {
  return (
    <section aria-labelledby={id} className="bg-midnight pb-[clamp(64px,8vw,120px)] pt-[clamp(56px,8vw,120px)]">
      <div className="wrap">
        <Reveal>
          <h1 id={id} className="t-head max-w-[16ch] text-[clamp(48px,7.4vw,124px)]">{title}</h1>
        </Reveal>
        {lede ? (
          <Reveal delay={0.1} className="mt-8 max-w-[62ch]">
            <p className="t-statement">{lede}</p>
          </Reveal>
        ) : null}
        {children}
      </div>
    </section>
  );
}
