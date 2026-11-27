import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Img } from "./Img";
import { Reveal } from "./Reveal";
import { reviews } from "../content/reviews";
import { site } from "../content/site";

/** Calm editorial quote slider: manual only, no autoplay. */
export function ReviewSlider() {
  const [i, setI] = useState(0);
  const r = reviews[i];
  const live = useRef<HTMLDivElement>(null);
  const go = (d: number) => setI((x) => (x + d + reviews.length) % reviews.length);
  return (
    <section aria-labelledby="reviews-title" className="on-paper section">
      <div className="wrap grid12 gap-y-10">
        <div className="col-span-12 md:col-span-4">
          <p className="t-caps mb-5">What they say</p>
          <h2 id="reviews-title" className="font-display text-[clamp(26px,2.6vw,40px)] font-normal leading-tight tracking-[-0.01em]">
            Wat anderen <em>zeggen</em>
          </h2>
          <p className="t-body mt-4 max-w-[34ch]">Opdrachtgevers, leveranciers en bruidsparen. Letterlijke fragmenten uit reviews op femmagency.nl.</p>
          <div className="mt-8 flex items-center gap-3">
            <button type="button" className="btn btn-ink h-12 w-12 justify-center px-0" onClick={() => go(-1)} aria-label="Vorige review">
              <ArrowLeft size={20} aria-hidden />
            </button>
            <button type="button" className="btn btn-ink h-12 w-12 justify-center px-0" onClick={() => go(1)} aria-label="Volgende review">
              <ArrowRight size={20} aria-hidden />
            </button>
            <span className="t-ui ml-2 tabular-nums" aria-hidden>
              {i + 1} / {reviews.length}
            </span>
          </div>
        </div>
        <div ref={live} className="col-span-12 md:col-span-7 md:col-start-6" aria-live="polite">
          <figure key={i} className="animate-[fadeUp_600ms_var(--ease-out)_both]">
            <blockquote lang={r.lang ?? "nl"}>
              <p className="font-text text-[clamp(22px,2vw,30px)] leading-[1.25]">“{r.text}”</p>
            </blockquote>
            <figcaption className="t-ui mt-6">
              <span className="font-semibold">{r.by}</span>
              {r.role ? <span>, {r.role}</span> : null}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/** A finished evening, the closing line, and the email as display type. */
export function Finale() {
  return (
    <>
      <section aria-labelledby="finale-title" className="relative min-h-[100svh] overflow-hidden bg-midnight">
        <Img id="keizersgracht-bridge" sizes="100vw" className="absolute inset-0" />
        <div className="absolute inset-0 bg-midnight/45" />
        <div className="wrap relative flex min-h-[100svh] flex-col justify-end pb-[10svh]">
          <Reveal>
            <h2 id="finale-title" lang="en" className="t-head hyphens-none md:max-w-[13ch]">
              Let’s create something <em>unforgettable.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="mt-6 max-w-[40ch]">
            <p className="t-statement">Vertel ons wat je wilt vieren, lanceren of samenbrengen. Wij denken vrijblijvend mee.</p>
          </Reveal>
          <p className="t-small mt-10 text-ivory">Foto: Keizersgracht bij avond, sfeerbeeld (CC BY-SA). Zie beeldverantwoording.</p>
        </div>
      </section>

      <section aria-label="Contact" className="on-light relative flex min-h-[86svh] flex-col justify-between py-10">
        <p className="wrap t-statement max-w-[28ch]">Een idee, een datum of alleen een gevoel? Schrijf het ons.</p>
        <div className="wrap">
          <a
            href={`mailto:${site.email}`}
            className="block w-fit font-display font-light leading-[0.95] tracking-[-0.01em] transition-colors duration-300 hover:text-[#6b5fa0] focus-visible:text-[#6b5fa0]"
            style={{ fontSize: "clamp(44px, 10.6vw, 190px)" }}
          >
            info@<wbr />femmagency.nl
          </a>
          <div className="t-ui mt-10 flex flex-col gap-3 md:flex-row md:justify-between">
            <span>
              <a className="link-under" href={site.phoneHref}>{site.phone}</a> · Amsterdam
            </span>
            <span className="flex gap-6">
              {site.socials.slice(0, 2).map((s) => (
                <a key={s.href} className="link-line" href={s.href} target="_blank" rel="noreferrer noopener">{s.label}</a>
              ))}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
