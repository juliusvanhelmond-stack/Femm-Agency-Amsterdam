import { Link } from "react-router-dom";
import { PageHead } from "../components/PageHead";
import { Reveal } from "../components/Reveal";
import { network, phases, promises, site } from "../content/site";
import { usePageMeta } from "../lib/hooks";

export default function AboutPage() {
  usePageMeta(
    "Over FEMM",
    "Over Mirjam en FEMM Agency: ruim vijftien jaar ervaring in evenementenorganisatie, een werkwijze in drie fasen en een netwerk van specialisten per opdracht.",
  );
  return (
    <>
      <PageHead title="Over FEMM" lede="Persoonlijke aandacht en creatieve ideeën, met rustige regie wanneer er tegelijk veel moet gebeuren." />

      <section aria-labelledby="mirjam-t" className="on-paper section">
        <div className="wrap grid12 gap-y-10">
          <div className="col-span-12 md:col-span-4">
            <div className="flex aspect-[4/5] flex-col items-center justify-center gap-3 bg-[#d3cde3] p-8 text-center">
              <p className="t-caps">Portret van Mirjam</p>
              <p className="t-small max-w-[24ch]">Hier komt een echt portret, aan te leveren door FEMM.</p>
            </div>
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-6">
            <h2 id="mirjam-t" className="font-display text-[clamp(40px,5vw,76px)] font-medium leading-[1] tracking-[-0.03em]">Dit is Mirjam.</h2>
            <p className="t-grace mt-8 text-[clamp(24px,2.4vw,36px)] leading-[1.2]">
              Ze luistert naar wat je voor ogen hebt, brengt de juiste mensen samen en houdt overzicht als alles tegelijk
              gebeurt.
            </p>
            <p className="t-body mt-8 max-w-[52ch]">
              FEMM Agency is een creatief evenementenbureau uit Amsterdam, met ruim vijftien jaar ervaring in
              evenementenorganisatie. Het bereik loopt van intieme bruiloften tot grote producties. Per opdracht wordt het
              juiste team leveranciers samengesteld; jij houdt één aanspreekpunt.
            </p>
          </div>
        </div>
      </section>

      <section id="werkwijze" aria-labelledby="ww-title" className="section scroll-mt-20 bg-midnight text-ivory">
        <div className="wrap">
          <h2 id="ww-title" className="font-display text-[clamp(36px,4.4vw,68px)] font-medium leading-[1.02] tracking-[-0.03em]">
            Van eerste idee tot afronding.
          </h2>
          <ol className="grid12 mt-14 gap-y-12">
            {phases.map((p, i) => (
              <Reveal as="li" key={p.name} delay={i * 0.08} className="col-span-12 md:col-span-4">
                <p className="t-caps text-spot">{p.name}</p>
                <p className="t-statement mt-4">{p.short}</p>
                {p.long.map((t) => (
                  <p key={t} className="t-body mt-4 text-ivory/90">{t}</p>
                ))}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="net-title" className="on-light section">
        <div className="wrap grid12 gap-y-12">
          <div className="col-span-12 md:col-span-5">
            <h2 id="net-title" className="font-display text-[clamp(32px,3.6vw,56px)] font-medium leading-[1.04] tracking-[-0.02em]">
              Per opdracht het juiste team.
            </h2>
            <p className="t-body mt-6 max-w-[44ch]">
              FEMM werkt met een netwerk van specialisten en zet per opdracht in wie nodig is: {network.join(", ").toLowerCase()}.
            </p>
          </div>
          <ul className="col-span-12 space-y-4 md:col-span-6 md:col-start-7">
            {promises.map((p) => (
              <li key={p} className="t-statement">{p}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-midnight py-24 text-ivory">
        <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-[clamp(32px,3.6vw,56px)] font-medium leading-[1.04] tracking-[-0.02em]">Maak kennis met FEMM.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-spot">Vertel je idee <span className="btn-arrow" aria-hidden>→</span></Link>
            <a href={site.phoneHref} className="btn btn-line">Bel {site.phone}</a>
          </div>
        </div>
      </section>
    </>
  );
}
