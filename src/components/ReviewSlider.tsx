import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { reviews } from "../content/reviews";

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
