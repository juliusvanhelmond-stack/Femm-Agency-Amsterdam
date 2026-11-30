import { Hero } from "../components/sections/Hero";
import { Expertise, Finale, People, Process, Reviews, Spotlight, Statement, WorkStack } from "../components/sections/HomeScenes";
import { Briefing } from "../components/Briefing";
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
  usePageMeta("Events die je voelt", "FEMM Agency is een creatief full-service evenementenbureau in Amsterdam: publieksevenementen, bedrijfsevenementen, bruiloften, privé-evenementen en marketing. Onafhankelijke redesign-demo.");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Statement />
      <Spotlight />
      <WorkStack />
      <Expertise />
      <Process />
      <People />
      <Reviews />
      <Finale />
      <Briefing />
    </>
  );
}
