import type { ReactNode } from "react";

/** Opening of every sub page: small eyebrow, a calm h1 and one sentence. Light, compact, consistent. */
export function PageHead({ eyebrow, title, lede, children, tone = "mist" }: { eyebrow?: ReactNode; title: ReactNode; lede?: ReactNode; children?: ReactNode; tone?: "mist" | "blush" | "ivory" }) {
  return (
    <section aria-labelledby="page-title" className={`${tone === "ivory" ? "" : tone} pb-[clamp(48px,6vw,80px)] pt-[clamp(128px,13vw,168px)]`}>
      <div className="wrap">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 id="page-title" tabIndex={-1} className="h1 mt-3 max-w-[20ch] outline-none">{title}</h1>
        {lede ? <p className="lead mt-5 max-w-[56ch] text-ink/75">{lede}</p> : null}
        {children}
      </div>
    </section>
  );
}
