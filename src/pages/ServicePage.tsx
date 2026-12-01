import { Link, useParams } from "react-router-dom";
import { Arrow, ParallaxImg, Reveal, SectionHead, TextLink } from "../components/Reveal";
import { CaseCard } from "../components/Cards";
import { cases } from "../content/cases";
import { serviceBySlug, services } from "../content/services";
import { usePageMeta } from "../lib/hooks";
import NotFound from "./NotFound";

const briefType = (slug: string, kind: string) =>
  slug === "marketing" ? "Marketing en communicatie" : ({ Zakelijk: "Bedrijfsevenement", Publiek: "Publieksevenement", Privé: "Privé-evenement", Bruiloft: "Bruiloft" } as Record<string, string>)[kind];

export default function ServicePage() {
  const { slug } = useParams();
  const s = serviceBySlug(slug);
  usePageMeta(s ? s.title : "Dienst niet gevonden", s ? `${s.title} met FEMM Agency in Amsterdam. ${s.summary}` : "Deze pagina bestaat niet.");
  if (!s) return <NotFound />;
  const related = s.caseCategory ? cases.filter((c) => c.category === s.caseCategory) : [];
  const others = services.filter((x) => x.slug !== s.slug);
  const contact = `/contact?type=${encodeURIComponent(briefType(s.slug, s.kind))}#briefing`;

  return (
    <article aria-labelledby="page-title">
      <header className="mist pb-[clamp(48px,6vw,80px)] pt-[clamp(120px,12vw,160px)]">
        <div className="wrap grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <p className="small"><Link to="/diensten" className="uline text-ink/70 hover:text-ink">Diensten</Link></p>
            <h1 id="page-title" tabIndex={-1} className="h1 mt-4 outline-none">{s.title}</h1>
            <p className="lead mt-5 max-w-[40ch] text-ink/80">{s.heading} {s.promise}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link to={contact} className="btn btn-primary">{s.cta}</Link>
              <a href="#aanpak" className="tlink">Wat we regelen <Arrow /></a>
            </div>
          </div>
          <figure>
            <div className="frame aspect-[4/3]"><ParallaxImg id={s.detailImage} sizes="(min-width: 768px) 45vw, 100vw" priority /></div>
            <figcaption className="small mt-2 text-ink/55">Sfeerbeeld, geen FEMM-project.</figcaption>
          </figure>
        </div>
      </header>

      <section aria-label="Over deze dienst" className="section">
        <div className="wrap grid gap-8 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <Reveal><h2 className="h2 max-w-[18ch]">{s.summary.split(".")[0]}.</h2></Reveal>
          <div className="space-y-4">
            {s.body.map((p) => <p key={p} className="body text-ink/80">{p}</p>)}
            <p className="small text-ink/60">Bijvoorbeeld: {s.examples.toLowerCase()}.</p>
          </div>
        </div>
      </section>

      <section id="aanpak" aria-labelledby="arr-title" className="sand section scroll-mt-20">
        <div className="wrap">
          <SectionHead id="arr-title" title="Wat we voor je regelen" />
          <div className="mt-10 grid gap-10 sm:grid-cols-2">
            {[["Organisatie", s.arranges], ["Communicatie", s.communication]].map(([t, list]) => (
              <div key={t as string}>
                <h3 className="h3">{t as string}</h3>
                <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
                  {(list as string[]).map((a) => <li key={a} className="body py-3">{a}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {related.length ? (
        <section aria-labelledby="rel-title" className="section">
          <div className="wrap">
            <SectionHead id="rel-title" eyebrow="Uit de praktijk" title={`Projecten: ${s.title.toLowerCase()}`} action={<TextLink to="/projecten">Alle projecten</TextLink>} />
            <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.slice(0, 3).map((c, k) => <Reveal as="li" key={c.slug} delay={k * 0.08}><CaseCard c={c} parallax /></Reveal>)}
            </ul>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="cta-title" className="mist section">
        <div className="wrap grid gap-10 md:grid-cols-2 md:items-end">
          <div>
            <h2 id="cta-title" className="h2 max-w-[20ch]">Benieuwd wat FEMM voor jouw event kan doen?</h2>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link to={contact} className="btn btn-primary">{s.cta}</Link>
            </div>
          </div>
          <nav aria-label="Andere diensten">
            <p className="eyebrow">Andere diensten</p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {others.map((o) => <li key={o.slug}><Link className="tlink" to={`/diensten/${o.slug}`}>{o.title}</Link></li>)}
            </ul>
          </nav>
        </div>
      </section>
    </article>
  );
}
