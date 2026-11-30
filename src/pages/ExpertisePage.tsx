import { useState } from "react";
import { Link } from "react-router-dom";
import { Img } from "../components/Img";
import { PageHead } from "../components/PageHead";
import { Reveal } from "../components/Reveal";
import { services } from "../content/services";
import { usePageMeta } from "../lib/hooks";

/** The ways FEMM can step in, as offered on femmagency.nl ("Conceptontwikkeling, volledige organisatie, tijdelijke ondersteuning of uitsluitend de Marketing"). */
const modes = [
  { t: "Concept", d: "Een creatief concept op maat, met moodboard, plan en offerte." },
  { t: "Volledige organisatie", d: "Van concept tot uitvoering en nazorg: regie, leveranciers en de dag zelf." },
  { t: "Tijdelijke ondersteuning", d: "Extra handen in de voorbereiding of productie van jouw evenement." },
  { t: "Alleen marketing", d: "Communicatie vóór, tijdens en na het event, ook als losse opdracht." },
];

/** Expertise as a chooser: pick a world, read everything about it in one panel. */
export default function ExpertisePage() {
  usePageMeta("Expertise", "Publieksevenementen, bedrijfsevenementen, bruiloften, privé-evenementen en marketing en communicatie: wat FEMM Agency per soort event regelt.");
  const [k, setK] = useState(0);
  const s = services[k];
  return (
    <>
      <PageHead title="Expertise" lede="Vijf soorten evenementen, één bureau. Kies hieronder wat je organiseert en zie wat FEMM voor je regelt." />

      <section aria-labelledby="modes-t" className="on-paper section">
        <div className="wrap">
          <p className="t-label text-[#6b5fa0]">Zo stappen we in</p>
          <h2 id="modes-t" className="t-head mt-5 max-w-[20ch]">Van het hele traject tot precies dat ene stuk</h2>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {modes.map((m, i) => (
              <Reveal as="li" key={m.t} delay={i * 0.06} className="rounded-[18px] bg-ivory p-7">
                <p className="font-display text-[clamp(24px,2vw,30px)] font-light leading-tight">{m.t}</p>
                <p className="t-body mt-3 text-[#3a335a]">{m.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="worlds-t" className="bg-midnight section text-ivory">
        <div className="wrap">
          <p className="t-label text-spot">Per soort event</p>
          <h2 id="worlds-t" className="t-head mt-5">Wat organiseer je?</h2>

          <div role="tablist" aria-label="Soort event" className="mt-12 flex flex-wrap gap-2">
            {services.map((x, i) => (
              <button
                key={x.slug}
                id={`tab-${x.slug}`}
                role="tab"
                type="button"
                aria-selected={i === k}
                aria-controls="world-panel"
                tabIndex={i === k ? 0 : -1}
                onClick={() => setK(i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                    const n = (k + (e.key === "ArrowRight" ? 1 : -1) + services.length) % services.length;
                    setK(n);
                    document.getElementById(`tab-${services[n].slug}`)?.focus();
                  }
                }}
                className={`btn ${i === k ? "btn-spot" : "btn-quiet"}`}
              >
                {x.kind}
              </button>
            ))}
          </div>

          <div id="world-panel" role="tabpanel" aria-labelledby={`tab-${s.slug}`} className="grid12 mt-12 gap-y-10">
            <div key={s.slug} className="col-span-12 animate-[fadeUp_500ms_var(--ease-out)_both] md:col-span-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[14px]">
                <Img id={s.image} sizes="(min-width: 768px) 30vw, 100vw" className="absolute inset-0" />
              </div>
              <p className="t-small mt-3 text-lilac">Sfeerbeeld, geen FEMM-project.</p>
            </div>
            <div className="col-span-12 md:col-span-7 md:col-start-6">
              <h3 className="font-display text-[clamp(34px,3.6vw,56px)] font-light leading-[1.05]">{s.title}</h3>
              <p className="t-statement mt-5">{s.promise}</p>
              <p className="t-body mt-4 max-w-[56ch] text-ivory/90">{s.summary}</p>
              <p className="t-small mt-4 text-lilac">Bijvoorbeeld: {s.examples.toLowerCase()}</p>
              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                <div>
                  <p className="t-label text-spot">Wat we regelen</p>
                  <ul className="mt-4 space-y-2">
                    {s.arranges.map((a) => <li key={a} className="t-body">{a}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="t-label text-spot">Communicatie</p>
                  <ul className="mt-4 space-y-2">
                    {s.communication.map((a) => <li key={a} className="t-body">{a}</li>)}
                  </ul>
                </div>
              </div>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link to={`/expertise/${s.slug}`} className="btn btn-spot">Alles over {s.title.toLowerCase()} <span className="btn-arrow" aria-hidden>→</span></Link>
                <Link to="/contact#briefing" className="btn btn-quiet">{s.cta}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
