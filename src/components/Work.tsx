import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Img } from "./Img";
import { Reveal } from "./Reveal";
import { Rings } from "./Rings";
import type { Case } from "../content/cases";
import { cases } from "../content/cases";

/** Cover for a case: a photograph of the venue when we have one, otherwise a typographic cover. */
export function CaseCover({ c, sizes, className = "", priority }: { c: Case; sizes: string; className?: string; priority?: boolean }) {
  if (c.cover) {
    return <Img id={c.cover} sizes={sizes} priority={priority} className={`absolute inset-0 ${className}`} imgClassName="media-cover zoom-img" />;
  }
  return (
    <div className={`absolute inset-0 flex flex-col justify-between bg-night p-[8%] text-lilac ${className}`} aria-hidden>
      <Rings className="zoom-img w-[34%] max-w-[160px]" />
      <p className="font-display text-[clamp(20px,2vw,30px)] font-semibold leading-[1.1] tracking-[-0.02em] text-ivory [font-stretch:80%]">
        “{c.quote.text}”
      </p>
    </div>
  );
}

function CaseMeta({ c }: { c: Case }) {
  return (
    <p className="t-small mt-2 text-lilac">
      {c.categoryLabel} · Rol van FEMM: {c.role}
      {c.venues.length ? ` · ${c.venues.join(" en ")}` : ""}
    </p>
  );
}

/** Three large editorial cases in alternating sizes. */
export function EditorialCases() {
  const [a, b, c] = cases;
  return (
    <section aria-labelledby="work-title" className="section bg-midnight">
      <div className="wrap">
        <Reveal>
          <h2 id="work-title" className="t-head max-w-[18ch]">Werk dat mensen bijblijft.</h2>
        </Reveal>
        <Reveal delay={0.08} className="mt-6 max-w-[56ch]">
          <p className="t-body">
            Elke case hieronder komt uit een review op femmagency.nl. De foto’s tonen de locaties, niet de events zelf.
          </p>
        </Reveal>

        <div className="grid12 mt-16 gap-y-16 md:mt-24">
          <Reveal className="col-span-12 md:col-span-8">
            <Link to={`/werk/${a.slug}`} className="zoom-host group block">
              <div className="relative aspect-[16/10] overflow-hidden bg-night">
                <CaseCover c={a} sizes="(min-width: 768px) 66vw, 100vw" />
              </div>
              <h3 className="mt-5 font-display text-[clamp(26px,2.6vw,40px)] font-semibold leading-tight tracking-[-0.02em] [font-stretch:82%]">
                <span className="link-line">{a.client}: {a.title}</span>
              </h3>
              <CaseMeta c={a} />
              <p className="t-body mt-3 max-w-[52ch]">{a.lead}</p>
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="col-span-12 md:col-span-4 md:mt-[22vw]">
            <Link to={`/werk/${b.slug}`} className="zoom-host group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-night">
                <CaseCover c={b} sizes="(min-width: 768px) 33vw, 100vw" />
              </div>
              <h3 className="mt-5 font-display text-[clamp(26px,2.2vw,34px)] font-semibold leading-tight tracking-[-0.02em] [font-stretch:82%]">
                <span className="link-line">{b.title}</span>
              </h3>
              <CaseMeta c={b} />
            </Link>
          </Reveal>

          <Reveal className="col-span-12 md:col-span-6 md:col-start-4">
            <Link to={`/werk/${c.slug}`} className="zoom-host group block">
              <div className="relative aspect-[3/2] overflow-hidden bg-night">
                <CaseCover c={c} sizes="(min-width: 768px) 50vw, 100vw" />
              </div>
              <h3 className="mt-5 font-display text-[clamp(26px,2.2vw,34px)] font-semibold leading-tight tracking-[-0.02em] [font-stretch:82%]">
                <span className="link-line">{c.client}: {c.title}</span>
              </h3>
              <CaseMeta c={c} />
              <p className="t-body mt-3 max-w-[52ch]">{c.lead}</p>
            </Link>
          </Reveal>
        </div>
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
        <h2 id="gallery-title" className="font-display text-[clamp(26px,2.6vw,40px)] font-semibold tracking-[-0.02em] [font-stretch:82%]">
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
              <h3 className="mt-4 font-display text-[22px] font-semibold leading-tight [font-stretch:85%]">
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
