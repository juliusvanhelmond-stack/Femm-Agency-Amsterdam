import { DayAfter, DeurenOpen, Gastenlijst, Opbouw, Speeches } from "../components/day/Evening";
import { Kennismaking, MorningHero, Moodboard } from "../components/day/Morning";
import { usePageMeta } from "../lib/hooks";
import { site } from "../content/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EventPlanner",
  name: "FEMM Agency",
  description: "Creatief full-service evenementenbureau in Amsterdam.",
  url: site.officialSite,
  telephone: "+31641844298",
  email: site.email,
  areaServed: "Amsterdam",
  address: { "@type": "PostalAddress", addressLocality: "Amsterdam", addressCountry: "NL" },
  sameAs: site.socials.map((s) => s.href),
};

export default function Home() {
  usePageMeta(
    "Van eerste idee tot the day after",
    "FEMM Agency is een creatief full-service evenementenbureau in Amsterdam: publieksevenementen, bedrijfsevenementen, bruiloften, privé-evenementen en marketing. Onafhankelijke redesign-demo.",
  );
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <MorningHero />
      <Kennismaking />
      <Moodboard />
      <Opbouw />
      <DeurenOpen />
      <Speeches />
      <Gastenlijst />
      <DayAfter />
    </>
  );
}
