import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Img } from "./Img";
import { Reveal } from "./Reveal";
import { SectionIntro } from "./SectionIntro";
import type { Case } from "../content/cases";
import { cases } from "../content/cases";

/** Cover for a case: a photograph of the venue when we have one, otherwise a typographic cover. */
export function CaseCover({ c, sizes, className = "", priority }: { c: Case; sizes: string; className?: string; priority?: boolean }) {
  if (c.cover) {
    return <Img id={c.cover} sizes={sizes} priority={priority} className={`absolute inset-0 ${className}`} imgClassName="media-cover zoom-img" />;
  }
  // No photo of this event yet: a quiet typographic cover with the client's own words.
  return (
    <div className={`absolute inset-0 flex flex-col justify-between bg-night p-[9%] text-ivory ${className}`} aria-hidden>
      <p className="t-label text-spot">{c.categoryLabel}</p>
      <div>
        <p className="font-display text-[clamp(20px,1.9vw,28px)] font-light leading-[1.3]">“{c.quote.text}”</p>
        <p className="t-small mt-4 text-lilac">{c.quote.by}</p>
      </div>
    </div>
  );
}

/** Featured work: three cases at the same size, each picture directly above its own text. */
export function EditorialCases() {
  const featured = cases.slice(0, 3);
  return (
    <section aria-labelledby="work-title" className="section bg-midnight text-ivory">
      <div className="wrap">
        <SectionIntro
          id="work-title"
          label="Werk"
          title="Uitgelichte projecten"
          lede="Bruiloften en events, beschreven door de opdrachtgevers zelf. De foto’s tonen de locaties."
          action={<Link to="/werk" className="btn btn-quiet">Bekijk al het werk <span className="btn-arrow" aria-hidden>→</span></Link>}
        />
        <ul className="mt-16 grid gap-x-6 gap-y-14 md:grid-cols-3">
          {featured.map((c, i) => (
            <Reveal as="li" key={c.slug} delay={i * 0.08}>
              <Link to={`/werk/${c.slug}`} className="zoom-host group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-night">
                  <CaseCover c={c} sizes="(min-width: 768px) 30vw, 100vw" />
                </div>
                <p className="t-label mt-6 text-spot">{c.categoryLabel}</p>
                <h3 className="mt-3 font-display text-[clamp(24px,2vw,30px)] font-light leading-tight">
                  <span className="link-line">{c.title}</span>
                </h3>
                <p className="t-small mt-2 text-lilac">{c.client} · Rol van FEMM: {c.role}</p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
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
        <h2 id="gallery-title" className="font-display text-[clamp(26px,2.6vw,40px)] font-light tracking-[-0.015em]">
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
              <h3 className="mt-4 font-display text-[22px] font-light leading-tight">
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
