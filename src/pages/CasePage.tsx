import { Link, useParams } from "react-router-dom";
import { Img } from "../components/Img";
import { Arrow, MaskLines, Reveal } from "../components/Reveal";
import { CaseCover } from "../components/CaseCover";
import { cases, caseBySlug } from "../content/cases";
import { media } from "../content/media";
import { usePageMeta } from "../lib/hooks";
import NotFound from "./NotFound";

/** A case as a short story: cover, the question, what FEMM did, what the client says, the venues. */
export default function CasePage() {
  const { slug } = useParams();
  const c = caseBySlug(slug);
  usePageMeta(c ? c.title : "Case niet gevonden", c ? `${c.lead} Rol van FEMM Agency: ${c.role}.` : "Deze case bestaat niet.");
  if (!c) return <NotFound />;
  const next = cases[(cases.indexOf(c) + 1) % cases.length];
  return (
    <article aria-labelledby="case-title">
      <header className="relative h-[92svh] min-h-[620px] overflow-hidden bg-ink">
        <CaseCover c={c} sizes="100vw" priority />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_0_38/0.45)_0%,rgb(10_0_38/0.1)_40%,rgb(10_0_38/0.9)_100%)]" />
        <div className="wrap relative flex h-full flex-col justify-end pb-12">
          <p className="label text-gold"><Link to="/werk" className="ulink">← Al het werk</Link> · {c.categoryLabel}</p>
          <MaskLines as="h1" id="case-title" className="h-xl mt-6 max-w-[14ch]" lines={[c.title]} />
          <dl className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
            <div><dt className="label text-lilac">Voor</dt><dd className="mt-2">{c.client}</dd></div>
            <div><dt className="label text-lilac">Rol van FEMM</dt><dd className="mt-2">{c.role}</dd></div>
            {c.venues.length ? <div><dt className="label text-lilac">Locatie</dt><dd className="mt-2">{c.venues.join(" en ")}</dd></div> : null}
            {c.scale ? <div><dt className="label text-lilac">Omvang</dt><dd className="mt-2">{c.scale}</dd></div> : null}
          </dl>
          {c.cover ? <p className="small mt-6 text-lilac">Locatiefoto, geen foto van het event zelf. {media[c.cover].credit}.</p> : null}
        </div>
      </header>

      <section aria-label="Het verhaal" className="light section">
        <div className="wrap grid12 gap-y-14">
          <Reveal className="col-span-12 md:col-span-7"><p className="h-md">{c.lead}</p></Reveal>
          <Reveal className="col-span-12 md:col-span-4" delay={0.05}>
            <h2 className="label text-mauve">De vraag</h2>
            {c.context.map((p) => <p key={p} className="body mt-4">{p}</p>)}
          </Reveal>
          <Reveal className="col-span-12 md:col-span-4 md:col-start-6" delay={0.1}>
            <h2 className="label text-mauve">Wat FEMM deed</h2>
            {c.contribution.map((p) => <p key={p} className="body mt-4">{p}</p>)}
          </Reveal>
          <Reveal className="col-span-12 md:col-span-3 md:col-start-10" delay={0.15}>
            <p className="small text-ink/60">Bron: {c.source}. Beelden en details van het event zelf kan FEMM aanvullen.</p>
          </Reveal>
        </div>
      </section>

      <section aria-label="Wat de opdrachtgever zegt" className="section bg-plum">
        <figure className="wrap">
          <p className="label text-gold">Review</p>
          <blockquote lang={c.quote.lang ?? "nl"} className="mt-8"><p className="h-lg max-w-[22ch]">“{c.quote.text}”</p></blockquote>
          <figcaption className="mt-8"><span className="font-semibold">{c.quote.by}</span><span className="text-lilac"> · {c.quote.role}{c.quote.paraphrase ? " (parafrase)" : ""}</span></figcaption>
        </figure>
      </section>

      {c.gallery.length > 1 ? (
        <section aria-label="De locaties" className="section bg-ink">
          <div className="wrap grid12 gap-y-10">
            {c.gallery.slice(1).map((g, i) => (
              <Reveal key={g} delay={i * 0.08} as="figure" className={i % 2 ? "col-span-12 md:col-span-5 md:mt-[10vw]" : "col-span-12 md:col-span-7"}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]"><Img id={g} sizes="(min-width: 768px) 55vw, 100vw" className="absolute inset-0" /></div>
                <figcaption className="small mt-3 text-lilac">{media[g].relation} {media[g].credit}.</figcaption>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      <nav aria-label="Volgende case" className="bg-night">
        <Link to={`/werk/${next.slug}`} className="wrap group flex flex-col gap-4 py-[clamp(70px,9vw,140px)] md:flex-row md:items-end md:justify-between">
          <span className="label text-gold">Volgende case</span>
          <span className="h-lg max-w-[16ch] transition-colors duration-500 group-hover:italic group-hover:text-lilac">{next.title} →</span>
        </Link>
      </nav>
      <section className="light py-20">
        <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="h-sm max-w-[26ch]">Ook zo’n dag voor ogen? Begin met een vrijblijvend gesprek.</p>
          <Link to="/contact" className="btn btn-ink">Let’s meet <Arrow /></Link>
        </div>
      </section>
    </article>
  );
}
