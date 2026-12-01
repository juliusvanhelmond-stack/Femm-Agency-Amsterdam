import { Link, useParams } from "react-router-dom";
import { Img } from "../components/Img";
import { Arrow, ParallaxImg, Reveal, TextLink } from "../components/Reveal";
import { CaseCard } from "../components/Cards";
import { cases, caseBySlug } from "../content/cases";
import { media } from "../content/media";
import { usePageMeta } from "../lib/hooks";
import NotFound from "./NotFound";

/** A project as a short, calm story: title and facts, the photograph, what happened, the client's words. */
export default function CasePage() {
  const { slug } = useParams();
  const c = caseBySlug(slug);
  usePageMeta(c ? c.title : "Project niet gevonden", c ? `${c.lead} Rol van FEMM Agency: ${c.role}.` : "Dit project bestaat niet.");
  if (!c) return <NotFound />;
  const more = cases.filter((x) => x.slug !== c.slug && x.cover).slice(0, 3);
  const facts = [
    ["Voor", c.client],
    ["Rol van FEMM", c.role],
    ...(c.venues.length ? [["Locatie", c.venues.join(" en ")]] : []),
    ...(c.scale ? [["Omvang", c.scale]] : []),
  ];

  return (
    <article aria-labelledby="page-title">
      <header className="pb-10 pt-[clamp(120px,12vw,160px)]">
        <div className="wrap">
          <p className="small"><Link to="/projecten" className="uline text-ink/70 hover:text-ink">Projecten</Link> <span className="text-ink/40">/</span> <span className="text-ink/70">{c.categoryLabel}</span></p>
          <h1 id="page-title" tabIndex={-1} className="h1 mt-4 max-w-[22ch] outline-none">{c.title}</h1>
          <p className="lead mt-5 max-w-[52ch] text-ink/80">{c.lead}</p>
          <dl className="mt-8 grid max-w-[880px] gap-x-8 gap-y-5 border-t border-ink/10 pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(([k, v]) => <div key={k}><dt className="small text-ink/55">{k}</dt><dd className="mt-1 font-medium">{v}</dd></div>)}
          </dl>
        </div>
      </header>

      {c.cover ? (
        <figure className="wrap">
          <div className="frame aspect-[16/9]"><ParallaxImg id={c.cover} sizes="(min-width: 1280px) 1180px, 100vw" priority strength={5} /></div>
          <figcaption className="small mt-2 text-ink/55">Locatiefoto, geen foto van het event zelf. {media[c.cover].credit}.</figcaption>
        </figure>
      ) : null}

      <section aria-label="Het verhaal" className="section">
        <div className="wrap grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="h3">De vraag</h2>
            {c.context.map((p) => <p key={p} className="body mt-3 text-ink/80">{p}</p>)}
          </div>
          <div>
            <h2 className="h3">Wat FEMM deed</h2>
            {c.contribution.map((p) => <p key={p} className="body mt-3 text-ink/80">{p}</p>)}
          </div>
        </div>
        <figure className="wrap mt-14">
          <Reveal className="blush rounded-[var(--radius)] p-8 md:p-12">
            <blockquote lang={c.quote.lang ?? "nl"}><p className="h3 max-w-[48ch] !font-medium">“{c.quote.text}”</p></blockquote>
            <figcaption className="small mt-4"><span className="font-semibold">{c.quote.by}</span><span className="text-ink/60">, {c.quote.role.toLowerCase()}{c.quote.paraphrase ? " (parafrase)" : ""}</span></figcaption>
          </Reveal>
        </figure>
      </section>

      {c.gallery.length > 2 ? (
        <section aria-label="De locaties" className="pb-[var(--section)]">
          <div className="wrap grid gap-6 sm:grid-cols-2">
            {c.gallery.slice(1, 3).map((g) => (
              <figure key={g}>
                <div className="frame aspect-[4/3]"><Img id={g} sizes="(min-width: 640px) 45vw, 100vw" className="absolute inset-0" /></div>
                <figcaption className="small mt-2 text-ink/55">{media[g].relation}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      <section aria-labelledby="cta-title" className="mist section">
        <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <h2 id="cta-title" className="h2 max-w-[20ch]">Ook zo’n dag voor ogen?</h2>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to="/contact" className="btn btn-primary">Plan een kennismaking</Link>
            <Link to="/projecten" className="tlink">Alle projecten <Arrow /></Link>
          </div>
        </div>
      </section>

      {more.length ? (
        <section aria-labelledby="more-title" className="section">
          <div className="wrap">
            <div className="flex items-end justify-between gap-6">
              <h2 id="more-title" className="h2">Meer projecten</h2>
              <TextLink to="/projecten" className="hidden sm:inline-flex">Alle projecten</TextLink>
            </div>
            <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((x, k) => <Reveal as="li" key={x.slug} delay={k * 0.08}><CaseCard c={x} parallax /></Reveal>)}
            </ul>
          </div>
        </section>
      ) : null}
    </article>
  );
}
