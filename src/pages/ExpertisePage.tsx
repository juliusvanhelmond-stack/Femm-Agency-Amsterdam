import { Link } from "react-router-dom";
import { Img } from "../components/Img";
import { PageHead } from "../components/PageHead";
import { Reveal } from "../components/Reveal";
import { services } from "../content/services";
import { usePageMeta } from "../lib/hooks";

export default function ExpertisePage() {
  usePageMeta("Expertise", "Publieksevenementen, bedrijfsevenementen, bruiloften, privé-evenementen en marketing en communicatie: de vijf werelden van FEMM Agency in Amsterdam.");
  return (
    <>
      <PageHead
        title={<>Vijf werelden, <em>één bureau.</em></>}
        lede="Concept, volledige organisatie, tijdelijke ondersteuning of alleen de marketing. Hoe kunnen we jou ontzorgen?"
      >
        <nav aria-label="Diensten op deze pagina" className="mt-12">
          <ul className="flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s.slug}><a href={`#${s.slug}`} className="btn btn-quiet">{s.kind}</a></li>
            ))}
          </ul>
        </nav>
      </PageHead>

      {services.map((s, i) => {
        const light = i % 2 === 0;
        return (
          <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-t`} className={`${light ? "on-light" : "bg-midnight"} section scroll-mt-20`}>
            <div className="wrap grid12 items-end gap-y-10">
              <Reveal className={`col-span-12 md:col-span-6 ${i % 2 ? "md:order-2 md:col-start-7" : ""}`}>
                <div className="relative aspect-[4/5] overflow-hidden md:aspect-[5/6]">
                  <Img id={s.image} sizes="(min-width: 768px) 48vw, 100vw" className="absolute inset-0" />
                </div>
                <p className={`t-small mt-3 ${light ? "text-[#3a335a]" : "text-lilac"}`}>Sfeerbeeld, geen FEMM-project.</p>
              </Reveal>
              <div className={`col-span-12 md:col-span-5 ${i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-8"}`}>
                <Reveal>
                  <p className="t-ui">{s.kind} · {s.examples}</p>
                  <h2 id={`${s.slug}-t`} className="t-head mt-4 text-[clamp(38px,4.4vw,72px)]">{s.title}</h2>
                </Reveal>
                <Reveal delay={0.08}>
                  <p className="t-statement mt-6">{s.promise}</p>
                  <p className="t-body mt-4">{s.summary}</p>
                </Reveal>
                <Reveal delay={0.16} className="mt-8 flex flex-wrap gap-3">
                  <Link to={`/expertise/${s.slug}`} className={`btn ${light ? "btn-ink" : "btn-spot"}`}>
                    Over {s.title.toLowerCase()} <span className="btn-arrow" aria-hidden>→</span>
                  </Link>
                  <Link to="/contact#briefing" className={`t-ui self-center ${light ? "" : "text-ivory"} link-under`}>{s.cta}</Link>
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
