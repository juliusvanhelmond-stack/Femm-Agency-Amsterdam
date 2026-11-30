import { Link } from "react-router-dom";
import { Img } from "../components/Img";
import { PageHead } from "../components/PageHead";
import { Reveal } from "../components/Reveal";
import { services } from "../content/services";
import { usePageMeta } from "../lib/hooks";

/** The three ways FEMM can step in, as offered on femmagency.nl ("Conceptontwikkeling, volledige organisatie, tijdelijke ondersteuning of uitsluitend de Marketing"). */
const modes = [
  { t: "Concept", d: "Een creatief concept op maat, met moodboard, plan en offerte." },
  { t: "Volledige productie", d: "Van eerste idee tot afronding: regie, leveranciers, uitvoering en nazorg, tot de dag erna." },
  { t: "Tijdelijke ondersteuning", d: "Extra handen in de voorbereiding of de productie van jouw evenement, precies waar het nodig is." },
];

export default function ExpertisePage() {
  usePageMeta(
    "Expertise",
    "Publieksevenementen, bedrijfsevenementen, bruiloften en privé-evenementen, met eventmarketing van uitnodiging tot campagne. Concept, volledige productie of tijdelijke ondersteuning.",
  );
  const worlds = services.filter((s) => s.slug !== "marketing");
  const marketing = services.find((s) => s.slug === "marketing")!;
  return (
    <>
      <PageHead title="Expertise" lede="Intiem of grootschalig, zakelijk of persoonlijk. FEMM stapt in waar jij het nodig hebt." />

      <section aria-labelledby="modes-t" className="on-paper section">
        <div className="wrap">
          <h2 id="modes-t" className="font-display text-[clamp(32px,3.6vw,56px)] font-medium leading-[1.04] tracking-[-0.02em]">Zo stapt FEMM in</h2>
          <ul className="grid12 mt-12 gap-y-10">
            {modes.map((m, i) => (
              <Reveal as="li" key={m.t} delay={i * 0.06} className="col-span-12 md:col-span-4">
                <p className="font-display text-[clamp(24px,2.2vw,34px)] font-medium">{m.t}</p>
                <p className="t-body mt-3 max-w-[38ch]">{m.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {worlds.map((s, i) => (
        <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-t`} className={`${i % 2 ? "on-light" : "bg-midnight text-ivory"} section scroll-mt-20`}>
          <div className="wrap grid12 items-center gap-y-10">
            <Reveal className={`col-span-12 md:col-span-6 ${i % 2 ? "md:order-2 md:col-start-7" : ""}`}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Img id={s.image} sizes="(min-width: 768px) 48vw, 100vw" className="absolute inset-0" />
              </div>
              <p className={`t-small mt-3 ${i % 2 ? "text-[#3a335a]" : "text-lilac"}`}>Sfeerbeeld, geen FEMM-project.</p>
            </Reveal>
            <div className={`col-span-12 md:col-span-5 ${i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-8"}`}>
              <p className="t-caps">{s.examples}</p>
              <h2 id={`${s.slug}-t`} className="mt-4 font-display text-[clamp(34px,3.8vw,60px)] font-medium leading-[1.04] tracking-[-0.03em]">{s.title.replace("evenementen", "\u00ADevenementen")}</h2>
              <p className="t-statement mt-6">{s.promise}</p>
              <p className="t-body mt-4">{s.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to={`/expertise/${s.slug}`} className={`btn ${i % 2 ? "btn-ink" : "btn-spot"}`}>Meer over {s.title.toLowerCase()} <span className="btn-arrow" aria-hidden>→</span></Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section id="marketing" aria-labelledby="marketing-t" className="section scroll-mt-20 bg-mauve text-midnight">
        <div className="wrap grid12 gap-y-10">
          <div className="col-span-12 md:col-span-6">
            <p className="t-caps">Loopt mee met elk event, ook los inzetbaar</p>
            <h2 id="marketing-t" className="mt-4 font-display text-[clamp(36px,4.4vw,68px)] font-medium leading-[1.02] tracking-[-0.03em]">Eventmarketing</h2>
            <p className="t-statement mt-6">{marketing.heading}</p>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            <p className="t-body">{marketing.body[0]}</p>
            <p className="t-body mt-4">Van uitnodiging of campagne tot live communicatie en de content erna. Als onderdeel van de organisatie, of als losse opdracht.</p>
            <Link to="/expertise/marketing" className="btn btn-ink mt-8">Meer over eventmarketing <span className="btn-arrow" aria-hidden>→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
