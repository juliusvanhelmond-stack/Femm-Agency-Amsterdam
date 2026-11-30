import { Link } from "react-router-dom";
import { ZoomParallax } from "../ui/zoom-parallax";
import TiltStackScroll, { type TiltStackCard } from "../ui/tilt-stack-scroll";
import { HoverImageList } from "../ui/hover-image-list";
import { StickySteps } from "../ui/sticky-steps";
import { Marquee } from "../ui/marquee";
import { WordReveal } from "../ui/word-reveal";
import { Arrow, MaskLines, Reveal } from "../Reveal";
import { Img, src } from "../Img";
import { media } from "../../content/media";
import { cases, caseBySlug } from "../../content/cases";
import { services } from "../../content/services";
import { phases, shownNames, site } from "../../content/site";

/* ───────────── 1 · Wie FEMM is: one paragraph that lights up as you read ───────────── */
export function Statement() {
  const facts = [
    { k: "15+", v: "jaar ervaring in evenementenorganisatie" },
    { k: "5", v: "soorten events, van festival tot bruiloft" },
    { k: "1", v: "aanspreekpunt, van concept tot the day after" },
  ];
  return (
    <section aria-labelledby="statement-label" className="light section">
      <div className="wrap">
        <p id="statement-label" className="label text-mauve">FEMM Agency · Amsterdam</p>
        <WordReveal
          className="h-md mt-8 max-w-[24ch] md:text-[clamp(40px,4.6vw,76px)]"
          text="Wij bedenken, organiseren en verzorgen evenementen die mensen bijblijven. Met creatieve concepten, een sterk netwerk en een ijzersterke organisatie."
        />
        <ul className="mt-20 grid gap-10 sm:grid-cols-3">
          {facts.map((f, i) => (
            <Reveal as="li" key={f.k} delay={i * 0.08} className="border-t border-ink/15 pt-6">
              <p className="display text-[clamp(64px,7vw,112px)] italic text-mauve">{f.k}</p>
              <p className="body mt-2 max-w-[24ch]">{f.v}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────── 2 · Backstage → spotlight (21st.dev Zoom Parallax) ───────────── */
export function Spotlight() {
  const imgs = ["gala-dinner", "olofskapel-interior", "wedding-tables-lights", "crowd-hearts", "table-namecard", "stage-yellow", "dinner-candles"];
  return (
    <section aria-labelledby="spot-title" className="relative bg-ink">
      <div className="wrap grid12 gap-y-6 pb-16 pt-[var(--section)]">
        <div className="col-span-12 md:col-span-7">
          <p className="label text-gold">Backstage</p>
          <MaskLines className="h-lg mt-6" lines={["Eerst de voorbereiding.", <em key="s" className="text-lilac">Scroll, en zie het samenkomen.</em>]} />
        </div>
        <Reveal className="col-span-12 md:col-span-4 md:col-start-9 md:self-end" delay={0.1}>
          <p className="body text-ivory/80">Een locatie, een tafel, een podium, een idee. Losse stukken die pas op de avond zelf één geheel worden.</p>
        </Reveal>
      </div>
      <ZoomParallax images={imgs.map((id, i) => ({ src: src(id, i === 0 ? 1920 : 1280), alt: media[id].alt }))}>
        <div className="wrap pb-[10vh]">
          <p className="label text-gold">Spotlight</p>
          <h2 id="spot-title" className="h-xl mt-4 max-w-[12ch]">Dan gaat het <em>licht</em> aan.</h2>
          <p className="lead mt-6 max-w-[40ch] text-ivory/90">Locatie, styling, catering, crew en entertainment: alles komt samen op het moment dat je gasten binnenkomen.</p>
          <p className="small mt-6 text-lilac">Sfeerbeelden, geen FEMM-projecten.</p>
        </div>
      </ZoomParallax>
    </section>
  );
}

/* ───────────── 3 · Werk (21st.dev Scroll Stacking Cards) ───────────── */
export function WorkStack() {
  const order = ["bruiloft-olofs-kapel-scheepvaartmuseum", "jubileum-miss-elegance", "bruiloft-vergulden-eenhoorn", "bruiloft-singelkerk-amstel-boat-house"];
  const cards: TiltStackCard[] = order.map((slug) => {
    const c = caseBySlug(slug)!;
    return {
      title: c.title,
      kicker: `${c.categoryLabel} · ${c.role}`,
      description: c.lead,
      image: c.cover ? src(c.cover, 1920) : undefined,
      alt: c.cover ? media[c.cover].alt : undefined,
      quote: c.cover ? undefined : c.quote.text,
      tags: c.venues.length ? c.venues : [c.client],
      price: c.scale ? c.scale.split(",")[0] : undefined,
      priceNote: c.scale ? c.scale.split(",")[1]?.trim() : undefined,
      cta: "Lees de case",
      href: `/werk/${c.slug}`,
      accent: "rgb(210 181 126)",
    };
  });
  return (
    <section aria-label="Uitgelicht werk" className="relative bg-ink">
      <TiltStackScroll cards={cards} eyebrow="Werk" heading="Momenten die bleven hangen" height="100svh" />
      <div className="wrap flex flex-col gap-4 pb-24 pt-4 md:flex-row md:items-center md:justify-between">
        <p className="small max-w-[60ch] text-lilac">Elke case komt uit een review van de opdrachtgever op femmagency.nl. De foto’s tonen de locaties, niet de events zelf.</p>
        <Link to="/werk" className="btn btn-line text-ivory">Al het werk ({cases.length}) <Arrow /></Link>
      </div>
    </section>
  );
}

/* ───────────── 4 · Expertise (hover image list) ───────────── */
export function Expertise() {
  return (
    <section aria-labelledby="exp-title" className="light section">
      <div className="wrap">
        <div className="grid12 gap-y-6">
          <div className="col-span-12 md:col-span-7">
            <p className="label text-mauve">Expertise</p>
            <MaskLines id="exp-title" className="h-lg mt-6" lines={["Vijf werelden,", <em key="e">één bureau.</em>]} />
          </div>
          <Reveal className="col-span-12 md:col-span-4 md:col-start-9 md:self-end" delay={0.1}>
            <p className="body">Conceptontwikkeling, volledige organisatie, tijdelijke ondersteuning of alleen de marketing. Kies je wereld.</p>
          </Reveal>
        </div>
        <div className="mt-16">
          <HoverImageList
            items={services.map((s) => ({ to: `/expertise/${s.slug}`, kicker: s.kind, title: s.title, text: s.summary, image: src(s.image, 1280), alt: media[s.image].alt }))}
          />
        </div>
        <p className="small mt-6 text-ink/60">Beelden zijn sfeerbeelden, geen FEMM-projecten.</p>
      </div>
    </section>
  );
}

/* ───────────── 5 · Werkwijze (sticky steps) ───────────── */
export function Process() {
  const imgs = ["olofskapel-interior", "table-namecard", "wedding-tables-lights"];
  return (
    <section aria-labelledby="process-title" className="section bg-ink">
      <div className="wrap">
        <p className="label text-gold">Werkwijze</p>
        <MaskLines id="process-title" className="h-lg mt-6 max-w-[14ch]" lines={["Van eerste idee", <span key="t">tot <em>the day after.</em></span>]} />
        <div className="mt-20">
          <StickySteps
            steps={phases.map((p, i) => ({ label: `${i + 1} · ${p.name}`, title: (() => { const t = p.line.split(": ")[1] ?? p.name; return t.charAt(0).toUpperCase() + t.slice(1); })(), text: p.long, image: src(imgs[i], 1280), alt: media[imgs[i]].alt }))}
          />
        </div>
        <Reveal className="mt-16 flex flex-wrap items-center gap-4">
          <Link to="/over-femm#werkwijze" className="btn btn-line text-ivory">Meer over de werkwijze <Arrow /></Link>
          <span className="small text-lilac">Sfeerbeelden, geen FEMM-projecten.</span>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── 6 · Mirjam en het netwerk ───────────── */
export function People() {
  return (
    <section aria-labelledby="people-title" className="bone section overflow-hidden">
      <div className="wrap grid12 gap-y-12">
        <div className="col-span-12 md:col-span-6">
          <p className="label text-mauve">Over FEMM</p>
          <MaskLines id="people-title" className="h-lg mt-6" lines={["Mirjam en", <em key="n">haar netwerk.</em>]} />
        </div>
        <Reveal className="col-span-12 md:col-span-5 md:col-start-8 md:self-end">
          <p className="lead">Mirjam is het gezicht van FEMM Agency. Klanten en leveranciers noemen in hun reviews steeds hetzelfde: rust onder druk, heldere communicatie en oog voor het kleinste detail.</p>
          <p className="body mt-5 text-ink/75">Per opdracht stelt FEMM het team samen uit een netwerk van specialisten: locatie, catering, styling, techniek, crew en entertainment. Jij houdt één aanspreekpunt.</p>
          <Link to="/over-femm" className="btn btn-ink mt-8">Maak kennis met FEMM <Arrow /></Link>
        </Reveal>
      </div>
      <div className="mt-24 bg-ink py-12 text-ivory">
        <div className="wrap">
          <p className="label text-gold">Namen en plekken die femmagency.nl toont</p>
        </div>
        <div className="mt-8">
          <Marquee label="Namen en locaties zoals getoond op femmagency.nl">
            {shownNames.map((n) => (
              <span key={n.name} className="flex items-center">
                <span className="display whitespace-nowrap px-8 text-[clamp(36px,4.6vw,72px)] italic text-ivory/90">{n.name}</span>
                <span aria-hidden className="text-gold">✦</span>
              </span>
            ))}
          </Marquee>
        </div>
        <p className="wrap small mt-2 text-lilac">De rol verschilt per naam (locatie, opdrachtgever, partner of productie) en is per naam nog niet bevestigd.</p>
      </div>
    </section>
  );
}

/* ───────────── 7 · Reviews ───────────── */
export function Reviews() {
  const list = [
    { text: "Wij hebben nooit een ‘dat kan niet’ gehoord. Met veel kunde en professionaliteit heeft ze alles op rolletjes laten draaien.", by: "Janneke & Boudewijn", role: "Bruidspaar", kind: "Bruiloft" },
    { text: "Van concept tot uitvoering – het was tot in de puntjes geregeld. In één woord fantastisch!", by: "Esther", role: "Eigenaar, Miss Elegance", kind: "Zakelijk jubileum" },
    { text: "Ondanks de uitdagende locatie en strakke planning bleef Mirjam altijd rustig, scherp en hield ze perfect het overzicht.", by: "Ruben", role: "Eigenaar, Entertainment Agency", kind: "Leverancier" },
  ];
  return (
    <section aria-labelledby="reviews-title" className="section bg-ink">
      <div className="wrap">
        <div className="grid12 gap-y-6">
          <div className="col-span-12 md:col-span-7">
            <p className="label text-gold">Reviews</p>
            <MaskLines id="reviews-title" className="h-lg mt-6" lines={["Wat klanten", <em key="z">over FEMM zeggen.</em>]} />
          </div>
          <Reveal className="col-span-12 md:col-span-4 md:col-start-9 md:self-end" delay={0.1}>
            <p className="body text-ivory/80">Letterlijke fragmenten uit reviews van bruidsparen, opdrachtgevers en leveranciers op femmagency.nl.</p>
          </Reveal>
        </div>
        <ul className="mt-16 grid gap-5 lg:grid-cols-3">
          {list.map((r, i) => (
            <Reveal as="li" key={r.by} delay={i * 0.1}>
              <figure className="group flex h-full flex-col rounded-[24px] bg-plum/70 p-8 ring-1 ring-ivory/10 transition-colors duration-500 hover:bg-plum md:p-10">
                <div className="flex items-center justify-between">
                  <p className="label text-gold">Review · {r.kind}</p>
                  <span aria-hidden className="display text-[72px] leading-[0.4] text-gold">“</span>
                </div>
                <blockquote className="mt-8 flex-1">
                  <p className="display text-[clamp(26px,2.2vw,34px)] leading-[1.15]">{r.text}</p>
                </blockquote>
                <figcaption className="mt-10 border-t border-ivory/15 pt-6">
                  <span className="block font-semibold">{r.by}</span>
                  <span className="small block text-lilac">{r.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────── 8 · Finale ───────────── */
export function Finale() {
  return (
    <section aria-labelledby="finale-title" className="relative overflow-hidden bg-ink">
      <div className="relative h-[88svh] min-h-[560px]">
        <Img id="keizersgracht-bridge" sizes="100vw" className="absolute inset-0" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_0_38/0.2)_0%,rgb(10_0_38/0.85)_100%)]" />
        <div className="wrap relative flex h-full flex-col justify-end pb-16">
          <MaskLines id="finale-title" className="h-xl max-w-[13ch]" lines={["Let’s create", <em key="s">something unforgettable.</em>]} />
          <Reveal delay={0.2} className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="lead max-w-[40ch] text-ivory/90">Een evenement op de planning? Vertel ons wat je wilt vieren, lanceren of samenbrengen. We denken vrijblijvend mee.</p>
            <div className="flex flex-wrap gap-3">
              <a href="#briefing" className="btn btn-gold">Start je briefing <Arrow /></a>
              <a href={site.phoneHref} className="btn btn-line text-ivory">Bel {site.phone}</a>
            </div>
          </Reveal>
          <p className="small mt-8 text-lilac">Keizersgracht bij avond. Sfeerbeeld, zie beeldverantwoording.</p>
        </div>
      </div>
    </section>
  );
}
