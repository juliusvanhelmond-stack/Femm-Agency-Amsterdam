import { Link } from "react-router-dom";
import { PageHead } from "../components/PageHead";
import { ServiceCard } from "../components/Cards";
import { SectionHead } from "../components/Reveal";
import { services } from "../content/services";
import { usePageMeta } from "../lib/hooks";

/** As offered on femmagency.nl: "Conceptontwikkeling, volledige organisatie, tijdelijke ondersteuning of uitsluitend de Marketing". */
const modes = [
  { t: "Een concept", d: "Een creatief plan op maat, met moodboard en offerte." },
  { t: "Volledige organisatie", d: "Van concept tot uitvoering en nazorg: regie, leveranciers en de dag zelf." },
  { t: "Extra handen", d: "Tijdelijke ondersteuning in de voorbereiding of productie van jouw evenement." },
  { t: "Alleen marketing", d: "Communicatie vóór, tijdens en na het event, ook als losse opdracht." },
];

export default function ServicesPage() {
  usePageMeta("Diensten", "Publieksevenementen, bedrijfsevenementen, bruiloften, privé-evenementen en marketing en communicatie: wat FEMM Agency voor je organiseert.");
  return (
    <>
      <PageHead eyebrow="Diensten" title="Wat we voor je organiseren" lede="Groot of intiem, zakelijk of persoonlijk: elk event krijgt een eigen aanpak. Kies wat je organiseert en lees wat FEMM voor je regelt." />

      <section aria-label="Soorten evenementen" className="section">
        <div className="wrap">
          <ul className="grid gap-x-6 gap-y-5 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3">
            {services.map((s) => <li key={s.slug}><ServiceCard s={s} /></li>)}
          </ul>
          <p className="small mt-10 text-ink/55">Sfeerbeelden, geen FEMM-projecten.</p>
        </div>
      </section>

      <section aria-labelledby="modes-title" className="mist section">
        <div className="wrap">
          <SectionHead id="modes-title" eyebrow="Samenwerken" title="Het hele traject, of precies dat ene stuk" intro="Je kiest zelf hoeveel je uit handen geeft." />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {modes.map((m) => (
              <li key={m.t} className="rounded-[var(--radius)] bg-ivory p-6">
                <h3 className="h3">{m.t}</h3>
                <p className="body mt-2 text-ink/75">{m.d}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to="/contact" className="btn btn-primary">Plan een kennismaking</Link>
            <Link to="/over-femm#werkwijze" className="tlink">Zo werken we</Link>
          </div>
        </div>
      </section>
    </>
  );
}
