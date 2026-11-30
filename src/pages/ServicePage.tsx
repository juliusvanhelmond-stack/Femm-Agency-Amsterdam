import { Link, useParams } from "react-router-dom";
import { Img } from "../components/Img";
import { Reveal } from "../components/Reveal";
import { CaseGallery } from "../components/Work";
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

  return (
    <article aria-labelledby="svc-title">
      <header className="bg-midnight pb-[clamp(64px,8vw,120px)] pt-[clamp(48px,7vw,110px)] text-ivory">
        <div className="wrap grid12 items-end gap-y-10">
          <div className="col-span-12 md:col-span-6">
            <p className="t-ui"><Link className="link-line text-lilac" to="/expertise">← Alle expertise</Link></p>
            <p className="t-label mt-10 text-spot">Expertise · {s.kind}</p>
            <Reveal>
              <h1 id="svc-title" className="t-head mt-5 max-w-[14ch] text-[clamp(44px,5.6vw,92px)]">{s.title}</h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="t-statement mt-6 max-w-[34ch]">{s.heading}</p>
            </Reveal>
            <Link to="/contact#briefing" className="btn btn-spot mt-10">{s.cta} <span className="btn-arrow" aria-hidden>→</span></Link>
          </div>
          <figure className="col-span-12 md:col-span-5 md:col-start-8">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[14px]">
              <Img id={s.detailImage} sizes="(min-width: 768px) 38vw, 100vw" priority className="absolute inset-0" />
            </div>
            <figcaption className="t-small mt-3 text-lilac">{media[s.detailImage].relation} {media[s.detailImage].credit}.</figcaption>
          </figure>
        </div>
      </header>

      <section aria-label="Wat we doen" className="on-light section">
        <div className="wrap grid12 gap-y-12">
          <Reveal className="col-span-12 md:col-span-6">
            <p className="t-statement">{s.promise}</p>
            <p className="t-body mt-5 max-w-[48ch]">{s.summary}</p>
          </Reveal>
          <div className="col-span-12 space-y-5 md:col-span-5 md:col-start-8">
            {s.body.map((p, i) => (
              <Reveal key={p} delay={i * 0.08}><p className="t-body">{p}</p></Reveal>
            ))}
            <Reveal delay={0.2}>
              <p className="t-body">Voorbeelden: {s.examples.toLowerCase()}.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="svc-arr" className="on-paper section">
        <div className="wrap grid12 gap-y-12">
          <div className="col-span-12 md:col-span-5">
            <h2 id="svc-arr" className="t-head">Wat we voor je regelen</h2>
            <p className="t-body mt-5 max-w-[40ch]">Via een vast netwerk van specialisten, per opdracht samengesteld.</p>
            <figure className="mt-10">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Img id={s.image} sizes="(min-width: 768px) 40vw, 100vw" className="absolute inset-0" />
              </div>
              <figcaption className="t-small mt-3">Sfeerbeeld, geen FEMM-project. {media[s.image].credit}.</figcaption>
            </figure>
          </div>
          <ul className="col-span-12 md:col-span-3 md:col-start-7">
            {s.arranges.map((a) => (
              <li key={a} className="t-ui py-2 text-[19px]">{a}</li>
            ))}
          </ul>
          <div className="col-span-12 md:col-span-3">
            <h3 className="t-ui font-semibold">Communicatie</h3>
            <ul className="mt-2">
              {s.communication.map((a) => (
                <li key={a} className="t-ui py-2 text-[17px]">{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {related.length ? <div className="bg-midnight pt-[var(--section)]"><CaseGallery items={related} title={`Cases: ${s.title.toLowerCase()}`} /></div> : null}

      <section aria-label="Contact" className="bg-spot py-20 text-midnight">
        <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="t-head max-w-[16ch]">{s.cta}.</p>
          <Link to="/contact#briefing" className="btn btn-ink">Let’s meet <span className="btn-arrow" aria-hidden>→</span></Link>
        </div>
      </section>

      <nav aria-label="Andere diensten" className="bg-midnight py-16">
        <ul className="wrap flex flex-wrap gap-x-8 gap-y-3">
          {others.map((o) => (
            <li key={o.slug}><Link className="t-ui link-line text-[19px]" to={`/expertise/${o.slug}`}>{o.title} →</Link></li>
          ))}
        </ul>
      </nav>
    </article>
  );
}
