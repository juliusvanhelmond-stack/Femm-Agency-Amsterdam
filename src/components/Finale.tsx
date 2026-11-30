import { Link } from "react-router-dom";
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
          <h2 id="reviews-title" className="font-display text-[clamp(26px,2.6vw,40px)] font-light leading-tight tracking-[-0.015em]">
            Wat anderen zeggen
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
    <section aria-labelledby="finale-title" className="on-light section">
      <div className="wrap grid12 items-center gap-y-12">
        <Reveal className="col-span-12 md:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[14px]">
            <Img id="keizersgracht-bridge" sizes="(min-width: 768px) 50vw, 100vw" className="absolute inset-0" />
          </div>
          <p className="t-small mt-3 text-[#3a335a]">Keizersgracht bij avond. Sfeerbeeld, zie beeldverantwoording.</p>
        </Reveal>
        <div className="col-span-12 md:col-span-5 md:col-start-8">
          <p className="t-label text-[#6b5fa0]">Contact</p>
          <h2 id="finale-title" className="t-head mt-5">Een evenement op de planning?</h2>
          <p className="t-statement mt-6">Vertel ons wat je wilt vieren, lanceren of samenbrengen. We denken vrijblijvend mee.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-ink">Plan een kennismaking <span className="btn-arrow" aria-hidden>→</span></Link>
          </div>
          <dl className="t-ui mt-10 grid grid-cols-2 gap-6">
            <div><dt className="t-label text-[#6b5fa0]">Bel</dt><dd className="mt-2"><a className="link-under" href={site.phoneHref}>{site.phone}</a></dd></div>
            <div><dt className="t-label text-[#6b5fa0]">Mail</dt><dd className="mt-2"><a className="link-under" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
