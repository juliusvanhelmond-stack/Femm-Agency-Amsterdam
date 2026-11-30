import { useId, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Img } from "../components/Img";
import { Reveal } from "../components/Reveal";
import { PerspectiveButton, SceneFrame, TypeScene } from "../components/Scene";
import { usePerspective } from "../lib/perspective";
import { usePageMeta } from "../lib/hooks";
import { site } from "../content/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EventPlanner",
  name: "FEMM Agency",
  description: "Creatief evenementenbureau uit Amsterdam.",
  url: site.officialSite,
  telephone: "+31641844298",
  email: site.email,
  areaServed: "Amsterdam",
  address: { "@type": "PostalAddress", addressLocality: "Amsterdam", addressCountry: "NL" },
  sameAs: site.socials.map((s) => s.href),
};

/* ───────────── Binnenkomen ─────────────
   One large event picture. In the regie view the same frame shows a production detail. */
function Binnenkomen() {
  const { view } = usePerspective();
  const behind = view === "regie";
  const frame = useId();
  return (
    <section aria-labelledby="hero-title" className="relative bg-midnight text-ivory">
      <div className="relative flex flex-col md:block md:h-[calc(100svh-84px)] md:min-h-[640px]">
        {/* the frame */}
        <div id={frame} className="relative aspect-[4/3] overflow-hidden max-md:order-3 md:absolute md:inset-0 md:aspect-auto">
          <div className="absolute inset-0" aria-hidden={behind}>
            <Img id="gala-dinner" sizes="100vw" priority className="absolute inset-0" />
          </div>
          <div className="curtain absolute inset-0" data-open={behind} aria-hidden={!behind}>
            <Img id="table-namecard" sizes="100vw" className="absolute inset-0" />
          </div>
          <div aria-hidden className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgb(10_0_38/0.88)_0%,rgb(10_0_38/0.55)_42%,rgb(10_0_38/0.05)_75%)] md:block" />
        </div>

        {/* stable text: same heading in both views */}
        <div className="wrap relative flex flex-col pb-8 pt-10 max-md:order-1 md:absolute md:inset-0 md:justify-end md:pb-14 md:pt-0">
          <div className="max-w-[640px]">
            <p className="t-caps text-lilac">Creatief evenementenbureau uit Amsterdam</p>
            <h1 id="hero-title" className="mt-5 font-display text-[clamp(52px,7.4vw,112px)] font-medium leading-[0.98] tracking-[-0.03em]">
              Alles komt samen.
            </h1>
            <p className="mt-5 font-display text-[clamp(22px,2.2vw,32px)] font-light leading-snug">
              Jij bent erbij. FEMM houdt de regie.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/werk" className="btn btn-spot">Bekijk het werk <span className="btn-arrow" aria-hidden>→</span></Link>
              <Link to="/contact" className="btn btn-line">Vertel je idee</Link>
            </div>
            <p className="t-small mt-6 text-lilac">
              Of direct: <a className="link-under text-ivory" href={site.phoneHref}>{site.phone}</a> ·{" "}
              <a className="link-under text-ivory" href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
        </div>

        {/* the switch, right at the picture; regie text appears beside it */}
        <div className="wrap relative pb-4 max-md:order-2 md:absolute md:right-0 md:top-8 md:flex md:max-w-[460px] md:flex-col md:items-end md:pb-0">
          <PerspectiveButton controls={frame} className="md:bg-midnight/85" />
          <p
            aria-live="polite"
            className="t-body mt-4 min-h-[3.2em] rounded-[14px] text-ivory transition-opacity duration-300 md:bg-midnight/85 md:p-5"
            style={{ opacity: behind ? 1 : 0 }}
          >
            <span className="t-caps mr-3 text-spot">Regie</span>
            Een ruimte vol gasten begint met keuzes over ontvangst, routing en timing.
          </p>
        </div>
      </div>
      <p className="wrap t-small py-3 text-lilac">Sfeerbeeld ter illustratie, geen FEMM-project. Eigen fotografie van FEMM volgt.</p>
    </section>
  );
}

/* ───────────── De productie wordt zichtbaar ───────────── */
function Bruiloft() {
  return (
    <section aria-labelledby="bruiloft-title" className="bg-midnight pb-[var(--section)] pt-10 text-ivory">
      <div className="wrap grid12 gap-y-10">
        <SceneFrame
          className="col-span-12"
          buttonClassName="justify-end"
          ratio="aspect-[4/3] md:aspect-[21/9]"
          moment={<Img id="olofskapel-interior" sizes="100vw" className="absolute inset-0" />}
          regie={
            <div className="absolute inset-0 grid grid-cols-2 gap-1 bg-midnight">
              <div className="relative overflow-hidden"><Img id="olofskapel-portal" sizes="50vw" className="absolute inset-0" /></div>
              <div className="relative overflow-hidden"><Img id="scheepvaartmuseum" sizes="50vw" className="absolute inset-0" /></div>
              <p className="absolute bottom-[8%] left-[4%] rounded-[12px] bg-midnight/85 px-5 py-3 font-display text-[clamp(22px,3vw,48px)] font-medium tracking-[-0.02em]">
                Van kapel naar museum.
              </p>
            </div>
          }
          momentCaption={<p className="t-small text-lilac">Locatiefoto: Olofs Kapel, Amsterdam. Geen foto van de bruiloft zelf.</p>}
          regieText="De bevestigde complexiteit: twee locaties, verschillende leveranciers en specifieke wensen. Mirjam was de weddingplanner."
        />
        <Reveal className="col-span-12 md:col-span-6">
          <p className="t-caps text-lilac">Bruiloft · Weddingplanner</p>
          <h2 id="bruiloft-title" className="mt-4 font-display text-[clamp(40px,5vw,80px)] font-medium leading-[1] tracking-[-0.03em]">
            Twee locaties. Eén bruiloft.
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="col-span-12 md:col-span-5 md:col-start-8 md:self-end">
          <p className="t-statement">
            Janneke en Boudewijn vierden hun huwelijk in Olof’s Kapel en Het Scheepvaartmuseum, met 300 gasten overdag en
            200 in de avond.
          </p>
          <figure className="mt-8">
            <blockquote className="t-body">“…wij hebben nooit een ‘dat kan niet’ gehoord.”</blockquote>
            <figcaption className="t-small mt-2 text-lilac">Janneke & Boudewijn, bruidspaar · review op femmagency.nl</figcaption>
          </figure>
          <Link to="/werk/bruiloft-olofs-kapel-scheepvaartmuseum" className="btn btn-spot mt-8">
            Bekijk de bruiloft <span className="btn-arrow" aria-hidden>→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── Andere ruimte, zelfde handschrift ───────────── */
function Jubileum() {
  return (
    <section aria-labelledby="jubileum-title" className="on-light pb-[var(--section)] pt-[clamp(64px,8vw,120px)]">
      <div className="wrap grid12 gap-y-10">
        <Reveal className="col-span-12 md:col-span-5">
          <p className="t-caps">Zakelijk jubileum · Concept en organisatie</p>
          <h2 id="jubileum-title" className="mt-4 font-display text-[clamp(40px,5vw,80px)] font-medium leading-[1] tracking-[-0.03em]">
            Tien jaar Miss Elegance.
          </h2>
          <p className="t-statement mt-6">
            Een zakelijk jubileum dat groot en in stijl gevierd mocht worden. Van eerste idee tot uitvoering, met korte
            lijnen en creatieve invulling volgens opdrachtgever Esther.
          </p>
          <figure className="mt-8">
            <blockquote className="t-body">“Van concept tot uitvoering – het was tot in de puntjes geregeld.”</blockquote>
            <figcaption className="t-small mt-2 text-[#4a4366]">Esther, eigenaar Miss Elegance · review op femmagency.nl</figcaption>
          </figure>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/werk/jubileum-miss-elegance" className="btn btn-ink">Bekijk het jubileum <span className="btn-arrow" aria-hidden>→</span></Link>
            <Link to="/werk" className="btn btn-line">Al het werk</Link>
          </div>
        </Reveal>
        <SceneFrame
          dark={false}
          className="col-span-12 md:col-span-6 md:col-start-7"
          ratio="aspect-[4/5]"
          moment={
            <TypeScene
              tone="mauve"
              kicker="Het moment"
              lines={["Tien jaar.", "Groot en", "in stijl."]}
              foot="Jubileumfeest van een wax- en laserkliniek in Amsterdam."
            />
          }
          regie={
            <TypeScene
              tone="ink"
              kicker="Achter de schermen"
              lines={["Meedenken.", "Creatieve", "invulling.", "Korte lijnen."]}
              foot="Zo beschrijft opdrachtgever Esther de samenwerking (parafrase van haar review)."
            />
          }
          momentCaption={<p className="t-small text-[#4a4366]">Typografische scène: van dit jubileum zijn nog geen beelden beschikbaar.</p>}
          regieText="Esther wilde meedenken over de invulling. FEMM kwam met creatieve ideeën, communiceerde snel en persoonlijk en verzorgde het feest van concept tot uitvoering."
        />
      </div>
    </section>
  );
}

/* ───────────── De mens achter de regie ───────────── */
function Mirjam() {
  return (
    <section aria-labelledby="mirjam-title" className="on-paper py-[clamp(120px,15vw,240px)]">
      <div className="wrap grid12 items-center gap-y-12">
        <SceneFrame
          dark={false}
          className="col-span-12 md:col-span-5"
          ratio="aspect-[4/5]"
          moment={
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#d3cde3] p-10 text-center text-ink">
              <p className="t-caps">Portret van Mirjam</p>
              <p className="t-small max-w-[26ch]">Hier komt een echt portret, aan te leveren door FEMM.</p>
            </div>
          }
          regie={
            <TypeScene
              tone="ink"
              kicker="Zo stapt FEMM in"
              lines={["Concept.", "Volledige productie.", "Tijdelijke", "ondersteuning."]}
              foot="Of alleen de marketing en communicatie rond je event."
            />
          }
          regieText="Van eerste idee tot afronding, of precies daar waar je ons nodig hebt."
        />
        <div className="col-span-12 md:col-span-6 md:col-start-7">
          <Reveal>
            <h2 id="mirjam-title" className="font-display text-[clamp(40px,5vw,80px)] font-medium leading-[1] tracking-[-0.03em]">
              Dit is Mirjam.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="t-grace mt-8 text-[clamp(26px,2.6vw,40px)] leading-[1.2]">
              Ze luistert naar wat je voor ogen hebt, brengt de juiste mensen samen en houdt overzicht als alles tegelijk
              gebeurt.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="t-body mt-8 max-w-[48ch]">
              Ruim vijftien jaar ervaring in evenementenorganisatie. Van intieme bruiloften tot grote producties; de toon
              blijft dichtbij, ook als de schaal verandert.
            </p>
            <p className="t-body mt-4 max-w-[48ch] font-semibold">Van eerste idee tot afronding, of precies daar waar je ons nodig hebt.</p>
            <Link to="/expertise" className="btn btn-ink mt-8">Bekijk de expertise <span className="btn-arrow" aria-hidden>→</span></Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Het volgende moment ─────────────
   The opening frame returns; this time the visitor's first sentence is the picture. */
function VolgendMoment() {
  const [idea, setIdea] = useState("");
  const nav = useNavigate();
  const field = useId();
  const example = "Een productlancering waar mensen het de volgende dag nog over hebben.";
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const s = idea.trim();
    nav(s ? `/contact?idee=${encodeURIComponent(s)}` : "/contact");
  };
  return (
    <section aria-labelledby="volgend-title" className="bg-midnight py-[var(--section)] text-ivory">
      <div className="wrap grid12 gap-y-10">
        <div className="col-span-12 md:col-span-5">
          <h2 id="volgend-title" className="font-display text-[clamp(40px,5vw,80px)] font-medium leading-[1] tracking-[-0.03em]">
            Wat wil jij dat je gasten bijblijft?
          </h2>
          <form onSubmit={submit} className="mt-10">
            <label htmlFor={field} className="t-caps block text-lilac">Jouw eerste zin</label>
            <textarea
              id={field}
              rows={3}
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submit(e); }}
              placeholder={`${example}…`}
              className="mt-3 w-full resize-none rounded-[14px] border-2 border-ivory/30 bg-night p-4 font-display text-[19px] leading-snug text-ivory placeholder:text-lilac/80 focus-visible:border-spot focus-visible:outline-none"
            />
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <button type="submit" className="btn btn-spot">Maak je briefing <span className="btn-arrow" aria-hidden>→</span></button>
              <span className="t-small text-lilac">
                of mail <a className="link-under text-ivory" href={`mailto:${site.email}`}>{site.email}</a> · bel{" "}
                <a className="link-under text-ivory" href={site.phoneHref}>{site.phone}</a>
              </span>
            </div>
          </form>
        </div>
        <SceneFrame
          className="col-span-12 md:col-span-6 md:col-start-7"
          buttonClassName="md:justify-end"
          ratio="aspect-[4/3]"
          moment={
            <div className="absolute inset-0">
              <Img id="gala-dinner" sizes="(min-width: 768px) 50vw, 100vw" className="absolute inset-0" />
              <div className="absolute inset-0 bg-midnight/75" />
              <p className="absolute inset-0 flex items-center p-[8%] font-display text-[clamp(24px,2.8vw,44px)] font-medium leading-[1.12] tracking-[-0.02em]">
                {idea.trim() ? `“${idea.trim()}”` : <span className="text-lilac">{example}</span>}
              </p>
            </div>
          }
          regie={
            <TypeScene
              tone="ink"
              kicker="Wat er daarna gebeurt"
              lines={["Kennismaking.", "Concept, moodboard", "en offerte.", "Regie tot de", "dag erna."]}
            />
          }
          momentCaption={<p className="t-small text-lilac">Het kader uit de opening, nu met jouw zin.</p>}
          regieText="Met jouw zin begint de kennismaking: doelen, gasten, wensen en budget. Daarna volgen een concept op maat en de organisatie."
        />
      </div>
    </section>
  );
}

export default function Home() {
  usePageMeta(
    "Alles komt samen",
    "FEMM Agency is een creatief evenementenbureau uit Amsterdam. Jij bent erbij, FEMM houdt de regie: van intieme bruiloften tot grote producties. Onafhankelijke redesign-demo.",
  );
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Binnenkomen />
      <Bruiloft />
      <Jubileum />
      <Mirjam />
      <VolgendMoment />
    </>
  );
}
