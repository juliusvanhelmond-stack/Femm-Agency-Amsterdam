import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Img } from "./Img";
import type { Case } from "../content/cases";
import { cases } from "../content/cases";

/** Cover for a case: a photograph of the venue when we have one, otherwise a typographic cover. */
export function CaseCover({ c, sizes, className = "", priority }: { c: Case; sizes: string; className?: string; priority?: boolean }) {
  if (c.cover) {
    return <Img id={c.cover} sizes={sizes} priority={priority} className={`absolute inset-0 ${className}`} imgClassName="media-cover zoom-img" />;
  }
  // No photo of this event yet: show it as the printed card it would have had, not as a stock picture.
  return (
    <div className={`absolute inset-0 grid place-items-center bg-night ${className}`} aria-hidden>
      <div className="zoom-img relative w-[78%] rotate-[-2deg] bg-[#fbfaf7] px-[8%] py-[10%] text-ink shadow-[0_24px_50px_-24px_rgb(0_0_0/0.8)]">
        <span className="absolute -top-[10px] left-1/2 block h-[22px] w-[86px] -translate-x-1/2 rotate-3 bg-[rgb(var(--rgb-lilac)/0.6)]" />
        <p className="t-caps text-violet">{c.categoryLabel}</p>
        <p className="t-ornament mt-4 text-[clamp(18px,1.7vw,26px)] leading-tight">{c.title}</p>
        <p className="t-grace mt-5 text-[clamp(16px,1.35vw,21px)] leading-snug">“{c.quote.text}”</p>
        <p className="t-small mt-4 text-[#4a4366]">{c.quote.by}</p>
      </div>
    </div>
  );
}

/** Horizontal scroll-snap gallery: native swipe, arrow buttons and arrow keys. No scroll-jacking. */
export function CaseGallery({ items = cases, title = "Alle cases" }: { items?: Case[]; title?: string }) {
  const row = useRef<HTMLUListElement>(null);
  const step = (dir: 1 | -1) => {
    const el = row.current;
    if (!el) return;
    const card = el.querySelector("li");
    const w = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * w, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return (
    <section aria-labelledby="gallery-title" className="bg-midnight pb-[var(--section)]">
      <div className="wrap mb-8 flex items-end justify-between gap-6">
        <h2 id="gallery-title" className="font-display text-[clamp(26px,2.6vw,40px)] font-normal tracking-[-0.01em]">
          {title}
        </h2>
        <div className="flex gap-2">
          <button type="button" className="btn btn-quiet h-12 w-12 justify-center px-0" onClick={() => step(-1)} aria-label="Vorige cases">
            <ArrowLeft size={20} aria-hidden />
          </button>
          <button type="button" className="btn btn-quiet h-12 w-12 justify-center px-0" onClick={() => step(1)} aria-label="Volgende cases">
            <ArrowRight size={20} aria-hidden />
          </button>
        </div>
      </div>
      <ul
        ref={row}
        className="snap-row"
        tabIndex={0}
        aria-label="Cases, scroll horizontaal of gebruik de pijltjestoetsen"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
        }}
      >
        {items.map((c) => (
          <li key={c.slug}>
            <Link to={`/werk/${c.slug}`} className="zoom-host group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-night">
                <CaseCover c={c} sizes="(min-width: 768px) 520px, 82vw" />
              </div>
              <h3 className="mt-4 font-display text-[22px] font-normal leading-tight">
                <span className="link-line">{c.title}</span>
              </h3>
              <p className="t-small mt-1 text-lilac">{c.client} · {c.role}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
