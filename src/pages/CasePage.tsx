import { Link, useParams } from "react-router-dom";
import { Img } from "../components/Img";
import { Reveal } from "../components/Reveal";
import { CaseCover } from "../components/Work";
import { Rings } from "../components/Rings";
import { cases, caseBySlug } from "../content/cases";
import { media } from "../content/media";
import { usePageMeta } from "../lib/hooks";
import NotFound from "./NotFound";

export default function CasePage() {
  const { slug } = useParams();
  const c = caseBySlug(slug);
  usePageMeta(c ? `${c.title}` : "Case niet gevonden", c ? `${c.lead} Rol van FEMM Agency: ${c.role}.` : "Deze case bestaat niet.");
  if (!c) return <NotFound />;
  const idx = cases.indexOf(c);
  const next = cases[(idx + 1) % cases.length];

  return (
    <article aria-labelledby="case-title">
      <header className="bg-midnight pt-[clamp(40px,6vw,96px)]">
        <div className="wrap">
          <Reveal>
            <h1 id="case-title" className="t-head max-w-[18ch] text-[clamp(44px,6.6vw,110px)]">{c.title}</h1>
          </Reveal>
          <p className="t-ui mt-6 text-lilac"><Link to="/werk" className="link-line">← Alle cases</Link> · {c.categoryLabel}</p>
          <dl className="t-ui mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
            <div><dt className="text-lilac">Voor</dt><dd className="mt-1">{c.client}</dd></div>
            <div><dt className="text-lilac">Rol van FEMM</dt><dd className="mt-1">{c.role}</dd></div>
            <div><dt className="text-lilac">Locatie</dt><dd className="mt-1">{c.venues.length ? c.venues.join(" en ") : "Niet genoemd in de bron"}</dd></div>
            <div><dt className="text-lilac">Omvang</dt><dd className="mt-1">{c.scale ?? "Niet genoemd in de bron"}</dd></div>
          </dl>
        </div>
        {c.cover ? (
          <div className="relative mt-14 aspect-[16/9] w-full overflow-hidden bg-night md:aspect-[21/9]">
            <CaseCover c={c} sizes="100vw" priority />
          </div>
        ) : (
          <div className="mt-14 bg-night py-14 text-lilac">
            <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:gap-12">
              <Rings className="w-32 shrink-0 md:w-44" />
              <p className="t-body max-w-[52ch] text-ivory">
                Beelden van dit project volgen. Tot die tijd laten we het verhaal en de woorden van de opdrachtgever
                spreken.
              </p>
            </div>
          </div>
        )}
        {c.cover ? <p className="wrap t-small py-3 text-lilac">Locatiebeeld: {media[c.cover].alt}. Geen foto van dit event. {media[c.cover].credit}.</p> : null}
      </header>

      <div className="on-light section">
        <div className="wrap grid12 gap-y-12">
          <Reveal className="col-span-12 md:col-span-6">
            <p className="t-statement">{c.lead}</p>
          </Reveal>
          <div className="col-span-12 space-y-10 md:col-span-5 md:col-start-8">
            <Reveal>
              <h2 className="t-ui font-semibold">De aanleiding</h2>
              {c.context.map((p) => <p key={p} className="t-body mt-2">{p}</p>)}
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="t-ui font-semibold">Wat FEMM deed</h2>
              {c.contribution.map((p) => <p key={p} className="t-body mt-2">{p}</p>)}
            </Reveal>
            <Reveal delay={0.16}>
              <p className="t-small text-[#3a335a]">Bron: {c.source}. Meer details, beelden en resultaten volgen zodra FEMM ze aanlevert.</p>
            </Reveal>
          </div>
        </div>
      </div>

      <figure className="section bg-mauve text-midnight">
        <div className="wrap">
          <blockquote lang={c.quote.lang ?? "nl"}>
            <p className="t-grace max-w-[22ch] text-[clamp(36px,5vw,76px)] leading-[1.05]">“{c.quote.text}”</p>
          </blockquote>
          <figcaption className="t-ui mt-8">
            <span className="font-semibold">{c.quote.by}</span>, {c.quote.role}
            {c.quote.paraphrase ? " (parafrase)" : ""}
          </figcaption>
        </div>
      </figure>

      {c.gallery.length > 1 ? (
        <section aria-label="De locaties" className="section bg-midnight">
          <div className="wrap grid12 gap-y-8">
            {c.gallery.slice(1).map((g, i) => (
              <Reveal key={g} delay={i * 0.08} as="figure" className={i % 2 ? "col-span-12 md:col-span-5 md:mt-[10vw]" : "col-span-12 md:col-span-7"}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Img id={g} sizes="(min-width: 768px) 55vw, 100vw" className="absolute inset-0" />
                </div>
                <figcaption className="t-small mt-3 text-lilac">{media[g].relation} {media[g].credit}.</figcaption>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      <nav aria-label="Volgende case" className="on-night">
        <Link to={`/werk/${next.slug}`} className="wrap group flex flex-col gap-3 py-[clamp(64px,8vw,128px)] md:flex-row md:items-end md:justify-between">
          <span className="t-ui text-lilac">Volgende case</span>
          <span className="t-head max-w-[18ch] transition-colors duration-300 group-hover:text-spot">{next.title} →</span>
        </Link>
      </nav>
      <section className="on-light py-16">
        <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="t-statement max-w-[30ch]">Ook zo’n dag voor ogen? Begin met een vrijblijvend gesprek.</p>
          <Link to="/contact#briefing" className="btn btn-ink">Let’s meet <span className="btn-arrow" aria-hidden>→</span></Link>
        </div>
      </section>
    </article>
  );
}
