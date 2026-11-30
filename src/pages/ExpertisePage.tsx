import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Img } from "../components/Img";
import { PageHead } from "../components/PageHead";
import { Arrow, Reveal } from "../components/Reveal";
import { services } from "../content/services";
import { usePageMeta } from "../lib/hooks";

/** As offered on femmagency.nl: "Conceptontwikkeling, volledige organisatie, tijdelijke ondersteuning of uitsluitend de Marketing". */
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
      <PageHead label="Expertise" title={["Vijf werelden,", <em key="e">één bureau.</em>]} lede="Kies wat je organiseert en zie wat FEMM voor je regelt. Of kies alleen het stuk waar je hulp bij zoekt." />
      <section aria-labelledby="modes-t" className="bone section">
        <div className="wrap">
          <p className="label text-mauve">Zo stappen we in</p>
          <h2 id="modes-t" className="h-md mt-6 max-w-[22ch]">Van het hele traject tot <em>precies dat ene stuk.</em></h2>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {modes.map((m, i) => (
              <Reveal as="li" key={m.t} delay={i * 0.07} className="group rounded-[22px] bg-ivory p-8 transition-transform duration-500 hover:-translate-y-1">
                <p className="display text-[56px] italic leading-none text-mauve">{i + 1}</p>
                <p className="h-sm mt-6">{m.t}</p>
                <p className="body mt-3 text-ink/75">{m.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="worlds-t" className="section bg-ink">
        <div className="wrap">
          <p className="label text-gold">Per soort event</p>
          <h2 id="worlds-t" className="h-lg mt-6">Wat <em>organiseer</em> je?</h2>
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
                  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                  const n = (k + (e.key === "ArrowRight" ? 1 : -1) + services.length) % services.length;
                  setK(n);
                  document.getElementById(`tab-${services[n].slug}`)?.focus();
                }}
                className={`btn ${i === k ? "btn-gold" : "btn-line text-ivory"}`}
              >
                {x.kind}
              </button>
            ))}
          </div>
          <div id="world-panel" role="tabpanel" aria-labelledby={`tab-${s.slug}`} className="mt-14">
            <AnimatePresence mode="wait">
              <motion.div key={s.slug} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="grid12 gap-y-10">
                <div className="col-span-12 md:col-span-5">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]"><Img id={s.image} sizes="(min-width: 768px) 40vw, 100vw" className="absolute inset-0" /></div>
                  <p className="small mt-3 text-lilac">Sfeerbeeld, geen FEMM-project.</p>
                </div>
                <div className="col-span-12 md:col-span-6 md:col-start-7">
                  <h3 className="h-lg break-words">{s.title.replace("evenementen", "\u00ADevenementen")}</h3>
                  <p className="lead mt-6">{s.promise}</p>
                  <p className="body mt-4 text-ivory/80">{s.summary}</p>
                  <p className="small mt-4 text-lilac">Bijvoorbeeld: {s.examples.toLowerCase()}</p>
                  <div className="mt-12 grid gap-10 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                    {[["Wat we regelen", s.arranges], ["Communicatie", s.communication]].map(([t, list]) => (
                      <div key={t as string}>
                        <p className="label text-gold">{t as string}</p>
                        <ul className="mt-5 space-y-3">
                          {(list as string[]).map((a) => <li key={a} className="flex gap-3 border-b border-ivory/10 pb-3"><span aria-hidden className="text-gold">✦</span><span className="min-w-0 break-words">{a}</span></li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="mt-12 flex flex-wrap gap-3">
                    <Link to={`/expertise/${s.slug}`} className="btn btn-gold">Meer over {s.kind.toLowerCase()} <Arrow /></Link>
                    <Link to={`/contact?type=${encodeURIComponent(s.slug === "marketing" ? "Marketing en communicatie" : s.kind === "Zakelijk" ? "Bedrijfsevenement" : s.kind === "Publiek" ? "Publieksevenement" : s.kind === "Privé" ? "Privé-evenement" : "Bruiloft")}#briefing`} className="btn btn-line text-ivory">{s.cta}</Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}
