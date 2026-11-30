import { Link, useParams } from "react-router-dom";
import { Img } from "../components/Img";
import { Arrow, MaskLines, Reveal } from "../components/Reveal";
import { CaseCover } from "../components/CaseCover";
import { cases } from "../content/cases";
import { media } from "../content/media";
import { serviceBySlug, services } from "../content/services";
import { usePageMeta } from "../lib/hooks";
import NotFound from "./NotFound";

export default function ServicePage() {
  const { slug } = useParams();
  const s = serviceBySlug(slug);
  usePageMeta(s ? s.title : "Dienst niet gevonden", s ? `${s.title} met FEMM Agency in Amsterdam. ${s.summary}` : "Deze pagina bestaat niet.");
  if (!s) return <NotFound />;
  const related = s.caseCategory ? cases.filter((c) => c.category === s.caseCategory) : [];
  const others = services.filter((x) => x.slug !== s.slug);
  const brief = s.slug === "marketing" ? "Marketing en communicatie" : ({ Zakelijk: "Bedrijfsevenement", Publiek: "Publieksevenement", Privé: "Privé-evenement", Bruiloft: "Bruiloft" } as Record<string, string>)[s.kind];
  return (
    <article aria-labelledby="svc-title">
      <header className="bg-ink pb-[clamp(64px,8vw,120px)] pt-[clamp(140px,14vw,200px)]">
        <div className="wrap grid12 items-end gap-y-12">
          <div className="col-span-12 md:col-span-6">
            <p className="label text-gold"><Link to="/expertise" className="ulink">← Expertise</Link> · {s.kind}</p>
            <MaskLines as="h1" id="svc-title" className="h-xl mt-6 break-words" lines={[s.title.replace("evenementen", "\u00ADevenementen")]} />
            <Reveal delay={0.2}><p className="lead mt-8 max-w-[34ch] text-ivory/90">{s.heading}</p></Reveal>
            <Link to={`/contact?type=${encodeURIComponent(brief)}#briefing`} className="btn btn-gold mt-10">{s.cta} <Arrow /></Link>
          </div>
          <figure className="col-span-12 md:col-span-5 md:col-start-8">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]"><Img id={s.detailImage} sizes="(min-width: 768px) 40vw, 100vw" priority className="absolute inset-0" /></div>
            <figcaption className="small mt-3 text-lilac">{media[s.detailImage].relation} {media[s.detailImage].credit}.</figcaption>
          </figure>
        </div>
      </header>

      <section aria-label="Wat we doen" className="light section">
        <div className="wrap grid12 gap-y-12">
          <Reveal className="col-span-12 md:col-span-6"><p className="h-md">{s.promise}</p><p className="lead mt-6 text-ink/75">{s.summary}</p></Reveal>
          <div className="col-span-12 space-y-5 md:col-span-5 md:col-start-8">
            {s.body.map((p, i) => <Reveal key={p} delay={i * 0.08}><p className="body">{p}</p></Reveal>)}
            <p className="small text-ink/60">Voorbeelden: {s.examples.toLowerCase()}.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="arr-t" className="bone section">
        <div className="wrap grid12 gap-y-12">
          <h2 id="arr-t" className="h-lg col-span-12 md:col-span-5">Wat we voor je <em>regelen</em></h2>
          {[["Organisatie", s.arranges], ["Communicatie", s.communication]].map(([t, list], i) => (
            <div key={t as string} className={`col-span-12 sm:col-span-6 md:col-span-3 ${i === 0 ? "md:col-start-7" : ""}`}>
              <p className="label text-mauve">{t as string}</p>
              <ul className="mt-5 space-y-3">{(list as string[]).map((a) => <li key={a} className="border-b border-ink/10 pb-3">{a}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      {related.length ? (
        <section aria-labelledby="rel-t" className="section bg-ink">
          <div className="wrap">
            <h2 id="rel-t" className="h-md">Uit de praktijk</h2>
            <ul className="mt-12 grid gap-6 md:grid-cols-3">
              {related.map((c) => (
                <li key={c.slug}>
                  <Link to={`/werk/${c.slug}`} className="group block">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-plum"><CaseCover c={c} sizes="(min-width: 768px) 30vw, 100vw" /></div>
                    <p className="h-sm mt-5 group-hover:italic">{c.title}</p>
                    <p className="small mt-1 text-lilac">{c.client} · {c.role}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <nav aria-label="Andere expertise" className="bg-night py-16">
        <ul className="wrap flex flex-wrap gap-x-10 gap-y-4">
          {others.map((o) => <li key={o.slug}><Link className="h-sm ulink" to={`/expertise/${o.slug}`}>{o.title}</Link></li>)}
        </ul>
      </nav>
    </article>
  );
}
