import { Link } from "react-router-dom";
import { Hero } from "../components/sections/Hero";
import { Img } from "../components/Img";
import { CaseCard, ReviewCard, ServiceCard } from "../components/Cards";
import { Marquee } from "../components/ui/marquee";
import { SectionHead, TextLink } from "../components/Reveal";
import { usePageMeta } from "../lib/hooks";
import { services } from "../content/services";
import { cases } from "../content/cases";
import { reviews } from "../content/reviews";
import { shownNames, site } from "../content/site";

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
  usePageMeta("Evenementenbureau in Amsterdam", "FEMM Agency is een creatief full-service evenementenbureau in Amsterdam: publieksevenementen, bedrijfsevenementen, bruiloften, privé-evenementen en marketing. Onafhankelijke redesign-demo.");
  const featured = cases.filter((c) => c.featured);
  const homeReviews = reviews.filter((r) => r.home);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />

      {/* Kennismaking */}
      <section aria-labelledby="intro-title" className="section">
        <div className="wrap grid items-center gap-10 md:grid-cols-[1.05fr_0.95fr] md:gap-16">
          <div>
            <p className="eyebrow">Over FEMM</p>
            <h2 id="intro-title" className="h2 mt-3 max-w-[22ch]">Bij FEMM draait alles om beleving, met jouw gasten in het middelpunt.</h2>
            <p className="body measure mt-5 text-ink/80">FEMM Agency is een creatief evenementenbureau uit Amsterdam. Mirjam is het gezicht van FEMM en je vaste aanspreekpunt, van de eerste kennismaking tot de dag erna. Voor elke opdracht stelt ze het juiste team samen uit een vertrouwd netwerk van specialisten.</p>
            <p className="body measure mt-4 text-ink/80">Opdrachtgevers, bruidsparen en leveranciers noemen steeds hetzelfde: rust onder druk, heldere communicatie en oog voor het kleinste detail.</p>
            <TextLink to="/over-femm" className="mt-7">Leer FEMM kennen</TextLink>
          </div>
          <figure>
            <div className="frame aspect-[5/4]"><Img id="rings-rose-femm" sizes="(min-width: 768px) 45vw, 100vw" className="absolute inset-0" /></div>
          </figure>
        </div>
      </section>

      {/* Diensten */}
      <section aria-labelledby="services-title" className="mist section">
        <div className="wrap">
          <SectionHead id="services-title" eyebrow="Diensten" title="Wat we organiseren" intro="Van een concept vanaf nul tot volledige organisatie, extra handen tijdens de productie of alleen de marketing." action={<TextLink to="/diensten">Alle diensten</TextLink>} />
          <ul className="mt-10 grid gap-x-6 gap-y-5 sm:mt-12 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3">
            {services.map((s) => <li key={s.slug}><ServiceCard s={s} /></li>)}
            <li className="flex">
              <div className="flex w-full flex-col justify-end rounded-[var(--radius)] bg-ivory p-7">
                <h3 className="h3">Iets anders in gedachten?</h3>
                <p className="body mt-2 text-ink/75">Vertel ons wat je wilt vieren, lanceren of samenbrengen. We denken graag vrijblijvend mee.</p>
                <TextLink to="/contact" className="mt-5">Neem contact op</TextLink>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* Uitgelichte projecten */}
      <section aria-labelledby="work-title" className="section">
        <div className="wrap">
          <SectionHead id="work-title" eyebrow="Projecten" title="Uitgelichte projecten" intro="Zoals opdrachtgevers en bruidsparen ze zelf beschreven." action={<TextLink to="/projecten">Alle projecten</TextLink>} />
          <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((c) => <li key={c.slug}><CaseCard c={c} /></li>)}
          </ul>
          <p className="small mt-10 text-ink/55">De foto’s tonen de locaties, niet de events zelf.</p>
        </div>
      </section>

      {/* Opdrachtgevers en locaties */}
      <section aria-labelledby="names-title" className="sand py-14 md:py-16">
        <h2 id="names-title" className="wrap eyebrow text-center !text-ink/60">Met trots samengewerkt met</h2>
        <div className="mx-auto mt-8 max-w-[1280px]">
          <Marquee label="Opdrachtgevers, partners en locaties">
            {shownNames.map((n) => (
              <span key={n.name} className="whitespace-nowrap px-6 text-[clamp(17px,1.5vw,21px)] font-semibold tracking-[-0.01em] text-ink/55 [font-stretch:104%] md:px-9">{n.name}</span>
            ))}
          </Marquee>
        </div>
      </section>

      {/* Reviews */}
      <section aria-labelledby="reviews-title" className="blush section">
        <div className="wrap">
          <h2 id="reviews-title" className="h2">Wat klanten over FEMM zeggen</h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {homeReviews.map((r) => <li key={r.by}><ReviewCard r={r} /></li>)}
          </ul>
        </div>
      </section>

      {/* Afsluiting */}
      <section aria-labelledby="cta-title" className="section">
        <div className="wrap">
          <div className="mist grid items-center gap-8 overflow-hidden rounded-[calc(var(--radius)*1.5)] md:grid-cols-[1fr_0.8fr]">
            <div className="p-8 md:p-12">
              <h2 id="cta-title" className="h2 max-w-[18ch]">Iets te vieren of te organiseren?</h2>
              <p className="body mt-4 max-w-[44ch] text-ink/80">Vertel ons wat je in gedachten hebt. Een budget hoeft nog niet vast te staan: dat bespreken we samen in een vrijblijvende kennismaking.</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link to="/contact" className="btn btn-primary">Plan een kennismaking</Link>
                <a href={site.phoneHref} className="tlink whitespace-nowrap">Bel {site.phone}</a>
              </div>
            </div>
            <div className="relative hidden h-full min-h-[320px] md:block"><Img id="keizersgracht-bridge" sizes="40vw" className="absolute inset-0" /></div>
          </div>
        </div>
      </section>
    </>
  );
}
