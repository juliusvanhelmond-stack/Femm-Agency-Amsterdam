import { Link } from "react-router-dom";
import { Hero } from "../components/sections/Hero";
import { CaseCard, ReviewCard, ServiceCard } from "../components/Cards";
import { Marquee } from "../components/ui/marquee";
import { ParallaxImg, Reveal, SectionHead, TextLink } from "../components/Reveal";
import { WordReveal } from "../components/ui/word-reveal";
import { ZoomParallax } from "../components/ui/zoom-parallax";
import { src } from "../components/Img";
import { media } from "../content/media";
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
            <WordReveal as="h2" id="intro-title" className="h2 mt-3 max-w-[22ch]" text="Bij FEMM draait alles om beleving, met jouw gasten in het middelpunt." />
            <p className="body measure mt-5 text-ink/80">FEMM Agency is een creatief evenementenbureau uit Amsterdam. Mirjam is het gezicht van FEMM en je vaste aanspreekpunt, van de eerste kennismaking tot de dag erna. Voor elke opdracht stelt ze het juiste team samen uit een vertrouwd netwerk van specialisten.</p>
            <p className="body measure mt-4 text-ink/80">Opdrachtgevers, bruidsparen en leveranciers noemen steeds hetzelfde: rust onder druk, heldere communicatie en oog voor het kleinste detail.</p>
            <TextLink to="/over-femm" className="mt-7">Leer FEMM kennen</TextLink>
          </div>
          <Reveal as="figure" delay={0.1}>
            <div className="frame aspect-[5/4]"><ParallaxImg id="rings-rose-femm" sizes="(min-width: 768px) 45vw, 100vw" /></div>
          </Reveal>
        </div>
      </section>

      {/* Signatuurmoment: van losse stukken naar één avond */}
      <section aria-labelledby="spot-title" className="dark">
        <div className="wrap grid gap-6 pb-12 pt-[var(--section)] md:grid-cols-2 md:items-end">
          <Reveal>
            <p className="eyebrow">Achter de schermen</p>
            <h2 className="h2 mt-3 max-w-[20ch]">Een locatie, een tafel, een podium, een idee.</h2>
          </Reveal>
          <Reveal delay={0.1}><p className="body max-w-[44ch] text-ivory/75 md:justify-self-end">Losse stukken die pas op de avond zelf samenkomen. Scroll mee.</p></Reveal>
        </div>
        <ZoomParallax images={["gala-dinner", "olofskapel-interior", "wedding-tables-lights", "crowd-hearts", "table-namecard", "stage-yellow", "dinner-candles"].map((id, i) => ({ src: src(id, i === 0 ? 1920 : 1280), alt: media[id].alt }))}>
          <div className="wrap pb-[12vh]">
            <h2 id="spot-title" className="h1 max-w-[14ch]">Dan gaat het licht aan.</h2>
            <p className="lead mt-4 max-w-[42ch] text-ivory/85">Locatie, styling, catering, crew en entertainment: alles klopt op het moment dat je gasten binnenkomen.</p>
            <p className="small mt-5 text-ivory/55">Sfeerbeelden, geen FEMM-projecten.</p>
          </div>
        </ZoomParallax>
      </section>

      {/* Diensten */}
      <section aria-labelledby="services-title" className="mist section">
        <div className="wrap">
          <SectionHead id="services-title" eyebrow="Diensten" title="Wat we organiseren" intro="Van een concept vanaf nul tot volledige organisatie, extra handen tijdens de productie of alleen de marketing." action={<TextLink to="/diensten">Alle diensten</TextLink>} />
          <ul className="mt-10 grid gap-x-6 gap-y-5 sm:mt-12 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3">
            {services.map((s, k) => <Reveal as="li" key={s.slug} delay={(k % 3) * 0.08}><ServiceCard s={s} /></Reveal>)}
            <Reveal as="li" delay={0.16} className="flex">
              <div className="flex w-full flex-col justify-end rounded-[var(--radius)] bg-ivory p-7">
                <h3 className="h3">Iets anders in gedachten?</h3>
                <p className="body mt-2 text-ink/75">Vertel ons wat je wilt vieren, lanceren of samenbrengen. We denken graag vrijblijvend mee.</p>
                <TextLink to="/contact" className="mt-5">Neem contact op</TextLink>
              </div>
            </Reveal>
          </ul>
        </div>
      </section>

      {/* Uitgelichte projecten */}
      <section aria-labelledby="work-title" className="section">
        <div className="wrap">
          <SectionHead id="work-title" eyebrow="Projecten" title="Uitgelichte projecten" intro="Zoals opdrachtgevers en bruidsparen ze zelf beschreven." action={<TextLink to="/projecten">Alle projecten</TextLink>} />
          <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((c, k) => <Reveal as="li" key={c.slug} delay={k * 0.1}><CaseCard c={c} parallax /></Reveal>)}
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
              <span key={n.name} className="whitespace-nowrap px-7 text-[clamp(20px,2vw,28px)] font-semibold tracking-[-0.015em] text-ink/50 [font-stretch:104%] md:px-11">{n.name}</span>
            ))}
          </Marquee>
        </div>
      </section>

      {/* Reviews */}
      <section aria-labelledby="reviews-title" className="blush section">
        <div className="wrap">
          <Reveal><h2 id="reviews-title" className="h2">Wat klanten over FEMM zeggen</h2></Reveal>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {homeReviews.map((r, k) => <Reveal as="li" key={r.by} delay={k * 0.1}><ReviewCard r={r} /></Reveal>)}
          </ul>
        </div>
      </section>

      {/* Afsluiting */}
      <section aria-labelledby="cta-title" className="section">
        <div className="wrap">
          <Reveal className="mist grid items-center gap-8 overflow-hidden rounded-[calc(var(--radius)*1.5)] md:grid-cols-[1fr_0.8fr]">
            <div className="p-8 md:p-12">
              <h2 id="cta-title" className="h2 max-w-[18ch]">Iets te vieren of te organiseren?</h2>
              <p className="body mt-4 max-w-[44ch] text-ink/80">Vertel ons wat je in gedachten hebt. Een budget hoeft nog niet vast te staan: dat bespreken we samen in een vrijblijvende kennismaking.</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link to="/contact" className="btn btn-primary">Plan een kennismaking</Link>
                <a href={site.phoneHref} className="tlink whitespace-nowrap">Bel {site.phone}</a>
              </div>
            </div>
            <div className="relative hidden h-full min-h-[340px] md:block"><ParallaxImg id="keizersgracht-bridge" sizes="40vw" strength={8} /></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
