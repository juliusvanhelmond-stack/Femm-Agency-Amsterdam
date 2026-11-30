import { Link, useParams } from "react-router-dom";
import { Img } from "../components/Img";
import { Reveal } from "../components/Reveal";
import { SceneFrame, TypeScene } from "../components/Scene";
import { cases, caseBySlug } from "../content/cases";
import { media } from "../content/media";
import { usePageMeta } from "../lib/hooks";
import NotFound from "./NotFound";

export default function CasePage() {
  const { slug } = useParams();
  const c = caseBySlug(slug);
  usePageMeta(c ? c.title : "Case niet gevonden", c ? `${c.lead} Rol van FEMM Agency: ${c.role}.` : "Deze case bestaat niet.");
  if (!c) return <NotFound />;
  const next = cases[(cases.indexOf(c) + 1) % cases.length];

  const moment = c.cover ? (
    <Img id={c.cover} sizes="100vw" priority className="absolute inset-0" />
  ) : (
    <TypeScene tone="mauve" kicker={c.categoryLabel} lines={[c.title]} foot="Typografische scène: van dit event zijn nog geen beelden beschikbaar." />
  );
  const regie = (
    <TypeScene
      tone="ink"
      kicker="Achter de schermen"
      lines={[c.role + ".", ...(c.venues.length ? [c.venues.join(" en ") + "."] : []), ...(c.scale ? [c.scale + "."] : [])]}
      foot={c.source}
    />
  );

  return (
    <article aria-labelledby="case-title">
      <header className="bg-midnight pb-10 pt-[clamp(40px,6vw,96px)] text-ivory">
        <div className="wrap">
          <p className="t-ui text-lilac">
            <Link to="/werk" className="link-line">← Al het werk</Link> · {c.categoryLabel}
          </p>
          <h1 id="case-title" className="mt-6 max-w-[20ch] font-display text-[clamp(40px,6vw,96px)] font-medium leading-[1] tracking-[-0.03em]">
            {c.title}
          </h1>
          <dl className="t-ui mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
            <div><dt className="text-lilac">Voor</dt><dd className="mt-1">{c.client}</dd></div>
            <div><dt className="text-lilac">Rol van FEMM</dt><dd className="mt-1">{c.role}</dd></div>
            {c.venues.length ? <div><dt className="text-lilac">Locatie</dt><dd className="mt-1">{c.venues.join(" en ")}</dd></div> : null}
            {c.scale ? <div><dt className="text-lilac">Omvang</dt><dd className="mt-1">{c.scale}</dd></div> : null}
          </dl>
          <SceneFrame
            className="mt-12"
            ratio="aspect-[4/3] md:aspect-[21/9]"
            moment={moment}
            regie={regie}
            momentCaption={
              c.cover ? (
                <p className="t-small text-lilac">Locatiefoto, geen foto van het event zelf. {media[c.cover].credit}.</p>
              ) : (
                <p className="t-small text-lilac">Eigen beeld van dit event kan FEMM later aanleveren.</p>
              )
            }
            regieText={c.contribution[0]}
          />
        </div>
      </header>

      <section aria-label="Het verhaal" className="on-light section">
        <div className="wrap grid12 gap-y-14">
          <Reveal className="col-span-12 md:col-span-4">
            <h2 className="t-caps text-violet">De vraag</h2>
            {c.context.map((p) => <p key={p} className="t-statement mt-4">{p}</p>)}
          </Reveal>
          <Reveal delay={0.08} className="col-span-12 md:col-span-4">
            <h2 className="t-caps text-violet">Wat FEMM deed</h2>
            {c.contribution.map((p) => <p key={p} className="t-statement mt-4">{p}</p>)}
          </Reveal>
          <Reveal delay={0.16} className="col-span-12 md:col-span-4">
            <h2 className="t-caps text-violet">Wat de opdrachtgever teruggeeft</h2>
            <figure className="mt-4">
              <blockquote lang={c.quote.lang ?? "nl"} className="t-grace text-[clamp(26px,2.4vw,36px)] leading-[1.15]">“{c.quote.text}”</blockquote>
              <figcaption className="t-small mt-4 text-[#3a335a]">
                {c.quote.by}, {c.quote.role.toLowerCase()}
                {c.quote.paraphrase ? " (parafrase)" : ""} · {c.source.toLowerCase()}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {c.gallery.length > 1 ? (
        <section aria-label="De locaties" className="section bg-midnight text-ivory">
          <div className="wrap grid12 gap-y-8">
            {c.gallery.slice(1).map((g, i) => (
              <Reveal key={g} delay={i * 0.08} as="figure" className={i % 2 ? "col-span-12 md:col-span-5 md:mt-[10vw]" : "col-span-12 md:col-span-7"}>
                <div className="relative aspect-[4/3] overflow-hidden"><Img id={g} sizes="(min-width: 768px) 55vw, 100vw" className="absolute inset-0" /></div>
                <figcaption className="t-small mt-3 text-lilac">{media[g].relation} {media[g].credit}.</figcaption>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      <nav aria-label="Volgende case" className="on-night">
        <Link to={`/werk/${next.slug}`} className="wrap group flex flex-col gap-3 py-[clamp(64px,8vw,128px)] md:flex-row md:items-end md:justify-between">
          <span className="t-ui text-lilac">Volgende case</span>
          <span className="max-w-[18ch] font-display text-[clamp(32px,4vw,64px)] font-medium leading-[1.02] tracking-[-0.02em] transition-colors duration-300 group-hover:text-spot">{next.title} →</span>
        </Link>
      </nav>
      <section className="on-light py-16">
        <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="t-statement max-w-[30ch]">Ook zo’n moment voor ogen? Begin met een vrijblijvend gesprek.</p>
          <Link to="/contact" className="btn btn-ink">Vertel je idee <span className="btn-arrow" aria-hidden>→</span></Link>
        </div>
      </section>
    </article>
  );
}
