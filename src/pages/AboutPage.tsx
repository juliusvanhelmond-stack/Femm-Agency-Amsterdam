import { Link } from "react-router-dom";
import { Img } from "../components/Img";
import { PageHead } from "../components/PageHead";
import { Reveal } from "../components/Reveal";
import { AboutMirjam, ProcessStair } from "../components/HomeSections";
import { ReviewSlider } from "../components/Finale";
import { network, phases, promises } from "../content/site";
import { usePageMeta } from "../lib/hooks";

export default function AboutPage() {
  usePageMeta("Over FEMM en werkwijze", "Over Mirjam en FEMM Agency: ruim 15 jaar ervaring in evenementenorganisatie en een werkwijze in drie fasen: Inspiratie, Creatie, Organisatie.");
  return (
    <>
      <PageHead title="Van concept tot the day after." lede="Bij FEMM Agency draait alles om beleving, met je gasten in het middelpunt." />
      <AboutMirjam />
      <section id="werkwijze" aria-labelledby="ww-title" className="bg-midnight pt-[var(--section)] scroll-mt-20">
        <div className="wrap">
          <h2 id="ww-title" className="t-head max-w-[14ch]">Drie fasen, één aanspreekpunt.</h2>
        </div>
        <ol className="mt-16">
          {phases.map((p, i) => (
            <li key={p.name} className={`${i % 2 ? "on-light" : "bg-night"} py-[clamp(72px,9vw,140px)]`}>
              <div className="wrap grid12 items-center gap-y-10">
                <div className={`col-span-12 max-md:order-2 md:col-span-6 ${i % 2 ? "md:order-2 md:col-start-7" : ""}`}>
                  <div className="relative aspect-[3/2] overflow-hidden">
                    <Img id={p.image} sizes="(min-width: 768px) 48vw, 100vw" className="absolute inset-0" />
                  </div>
                  <p className={`t-small mt-3 ${i % 2 ? "text-[#3a335a]" : "text-lilac"}`}>Sfeerbeeld, geen FEMM-project.</p>
                </div>
                <div className={`col-span-12 md:col-span-5 ${i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-8"}`}>
                  <Reveal>
                    <h3 className="t-head">{p.name}</h3>
                  </Reveal>
                  {p.long.map((t, k) => (
                    <Reveal key={t} delay={0.06 * (k + 1)}><p className="t-body mt-4">{t}</p></Reveal>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <ProcessStair withLink={false} />
      <section aria-labelledby="why-title" className="on-light section">
        <div className="wrap grid12 gap-y-12">
          <h2 id="why-title" className="t-head col-span-12 md:col-span-5">Waarom FEMM</h2>
          <ul className="col-span-12 space-y-5 md:col-span-6 md:col-start-7">
            {promises.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 0.04} className="t-statement">{p}</Reveal>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="net-title" className="on-paper section">
        <div className="wrap grid12 gap-y-10">
          <div className="col-span-12 md:col-span-5">
            <h2 id="net-title" className="t-head">Het netwerk</h2>
            <p className="t-body mt-5 max-w-[42ch]">
              FEMM presenteert geen groot vast team. Per opdracht wordt het juiste team leveranciers samengesteld, met
              één aanspreekpunt voor jou.
            </p>
          </div>
          <div className="col-span-12 md:col-span-7">
            <p className="t-statement">{network.join(", ")}.</p>
            <figure className="mt-10">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Img id="wedding-tables-lights" sizes="(min-width: 768px) 56vw, 100vw" className="absolute inset-0" />
              </div>
              <figcaption className="t-small mt-3">Sfeerbeeld, geen FEMM-project.</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <ReviewSlider />
      <section className="bg-midnight py-24">
        <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="t-head max-w-[16ch]">Maak kennis met FEMM.</p>
          <Link to="/contact#briefing" className="btn btn-spot">Let’s meet <span className="btn-arrow" aria-hidden>→</span></Link>
        </div>
      </section>
    </>
  );
}
