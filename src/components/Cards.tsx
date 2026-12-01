import { Link } from "react-router-dom";
import { Img } from "./Img";
import { Arrow, ParallaxImg } from "./Reveal";
import type { Case } from "../content/cases";
import type { Service } from "../content/services";
import type { Review } from "../content/reviews";

/** One service: photo, title, one line, a quiet link. The whole card is the link. */
export function ServiceCard({ s, sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 96px" }: { s: Service; sizes?: string }) {
  return (
    <Link to={`/diensten/${s.slug}`} className="group grid grid-cols-[96px_1fr] items-center gap-4 sm:flex sm:h-full sm:flex-col sm:items-stretch sm:gap-0">
      <div className="frame aspect-square sm:aspect-[4/3]"><Img id={s.image} sizes={sizes} className="absolute inset-0" /></div>
      <div>
        <h3 className="h3 sm:card-title">{s.title}</h3>
        <p className="body card-text !text-[15.5px] sm:!text-[17px]">{s.promise}</p>
        <span className="card-more hidden sm:inline-flex">Meer over {s.kind === "Marketing" ? "marketing" : s.title.toLowerCase()} <Arrow /></span>
      </div>
    </Link>
  );
}

/** A project: the photograph stands on its own, title and one sentence underneath. */
export function CaseCard({ c, sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw", parallax }: { c: Case; sizes?: string; parallax?: boolean }) {
  return (
    <Link to={`/projecten/${c.slug}`} className="group card">
      <div className="frame aspect-[16/10] sm:aspect-[4/3]">
        {c.cover ? (
          parallax ? <ParallaxImg id={c.cover} sizes={sizes} strength={5} /> : <Img id={c.cover} sizes={sizes} className="absolute inset-0" />
        ) : (
          <div className="absolute inset-0 flex items-end bg-mist p-6">
            <p className="max-w-[26ch] text-[17px] leading-snug text-ink/80">“{c.quote.text}”</p>
          </div>
        )}
      </div>
      <p className="small mt-4 text-ink/60">{c.categoryLabel}</p>
      <h3 className="h3 mt-1">{c.title}</h3>
      <p className="body card-text">{c.lead}</p>
      <span className="card-more">Bekijk project <Arrow /></span>
    </Link>
  );
}

/** Star rating as icons. Only rendered when the real score is known. */
export function Stars({ rating }: { rating: number }) {
  return (
    <p className="flex gap-0.5 text-gold" aria-label={`${rating} van de 5 sterren`} role="img">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4" aria-hidden fill={i < rating ? "currentColor" : "none"} stroke="currentColor" strokeWidth={i < rating ? 0 : 1.2}>
          <path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.6L10 14.7l-5.1 2.7 1-5.6-4.1-4 5.7-.8z" />
        </svg>
      ))}
    </p>
  );
}

/** Compact review: the words, the stars when known, the name. Nothing else. */
export function ReviewCard({ r }: { r: Review }) {
  return (
    <figure className="flex h-full flex-col rounded-[var(--radius)] bg-white/70 p-6 md:p-7">
      {r.rating ? <Stars rating={r.rating} /> : null}
      <blockquote lang={r.lang ?? "nl"} className={`flex-1 ${r.rating ? "mt-4" : ""}`}>
        <p className="body text-ink/85">{r.text}</p>
      </blockquote>
      <figcaption className="small mt-5 font-semibold">{r.by}{r.role && r.kind !== "bruidspaar" ? <span className="font-normal text-ink/60">, {r.role.replace(/^Eigenaar, /, "")}</span> : null}</figcaption>
    </figure>
  );
}
