import { Hero } from "../components/Hero";
import { AboutMirjam, ExpertiseList, Intro, NamesParagraph, ProcessStair, QuoteSpread, Spotlight } from "../components/HomeSections";
import { CaseGallery, EditorialCases } from "../components/Work";
import { Finale, ReviewSlider } from "../components/Finale";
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
    "Events die je voelt",
    "FEMM Agency is een creatief full-service evenementenbureau in Amsterdam: publieksevenementen, bedrijfsevenementen, bruiloften, privé-evenementen en marketing. Onafhankelijke redesign-demo.",
  );
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Intro />
      <Spotlight />
      <EditorialCases />
      <CaseGallery title="Meer werk" />
      <ExpertiseList />
      <ProcessStair />
      <AboutMirjam />
      <QuoteSpread />
      <ReviewSlider />
      <NamesParagraph />
      <Finale />
    </>
  );
}
