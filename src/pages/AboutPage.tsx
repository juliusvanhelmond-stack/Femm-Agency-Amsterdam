import { Link } from "react-router-dom";
import { PageHead } from "../components/PageHead";
import { ParallaxImg, Reveal, SectionHead } from "../components/Reveal";
import { StickySteps } from "../components/ui/sticky-steps";
import { network, phases, promises, site } from "../content/site";
import { usePageMeta } from "../lib/hooks";

export default function AboutPage() {
  usePageMeta("Over FEMM", "Maak kennis met Mirjam en FEMM Agency: een creatief evenementenbureau in Amsterdam met ruim vijftien jaar ervaring, een vast aanspreekpunt en een werkwijze in drie fasen.");
  return (
    <>
      <PageHead tone="blush" eyebrow="Over FEMM" title="Een evenementenbureau met een vast gezicht" lede="Bij FEMM draait alles om beleving, met jouw gasten in het middelpunt. Van het eerste idee tot de dag erna." />

      <section aria-labelledby="mirjam-title" className="section">
        <div className="wrap grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
          <div>
            <h2 id="mirjam-title" className="h2">Mirjam, het gezicht van FEMM</h2>
            <p className="body measure mt-5 text-ink/80">FEMM Agency is een creatief full-service evenementenbureau in Amsterdam, met ruim vijftien jaar ervaring in het organiseren van publieksevenementen, bedrijfsevenementen, bruiloften en privéfeesten.</p>
            <p className="body measure mt-4 text-ink/80">Mirjam is je vaste aanspreekpunt. Ze luistert eerst, denkt mee en komt met ideeën die bij jou passen. Daarna neemt ze de organisatie uit handen. Voor elke opdracht stelt ze het juiste team samen uit een netwerk van specialisten, van locatie en catering tot techniek en entertainment.</p>
            <p className="body measure mt-4 text-ink/80">In reviews noemen opdrachtgevers, bruidsparen en leveranciers steeds hetzelfde: rust onder druk, heldere communicatie, creatieve ideeën en oog voor het kleinste detail.</p>
            <figure className="mt-8 border-l-2 border-lilac pl-5">
              <blockquote lang="en"><p className="body text-ink/85">“Mirjam is an event organiser you can rely on: she is professional and calm.”</p></blockquote>
              <figcaption className="small mt-2 text-ink/60">Oliviana &amp; Ruben, bruidspaar</figcaption>
            </figure>
          </div>
          <figure>
            <div className="frame aspect-[4/5]"><ParallaxImg id="table-namecard" sizes="(min-width: 768px) 40vw, 100vw" /></div>
            <figcaption className="small mt-2 text-ink/55">Sfeerbeeld, geen FEMM-project.</figcaption>
          </figure>
        </div>
      </section>

      <section id="werkwijze" aria-labelledby="ww-title" className="mist section scroll-mt-20">
        <div className="wrap">
          <SectionHead id="ww-title" eyebrow="Werkwijze" title="Zo werken we samen" intro="Drie fasen, één aanspreekpunt. Tot en met de dag erna." />
          <div className="mt-14">
            <StickySteps steps={phases.map((p, k) => ({ name: p.name, title: (() => { const t = p.line.split(": ")[1] ?? p.name; return t.charAt(0).toUpperCase() + t.slice(1); })(), text: p.long, image: ["olofskapel-interior", "table-namecard", "wedding-tables-lights"][k] }))} />
          </div>
        </div>
      </section>

      <section aria-labelledby="why-title" className="section">
        <div className="wrap grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <SectionHead id="why-title" eyebrow="Waarom FEMM" title="Waar je op kunt rekenen" />
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {promises.map((p, k) => (
              <Reveal as="li" key={p} delay={(k % 2) * 0.06} className="body flex gap-3 border-b border-ink/10 py-3.5">
                <svg viewBox="0 0 16 16" className="mt-[0.35em] h-4 w-4 shrink-0 text-mauve" aria-hidden><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <span>{p}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="net-title" className="sand section">
        <div className="wrap grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <SectionHead id="net-title" eyebrow="Netwerk" title="Per opdracht het juiste team" />
          <ul className="flex flex-wrap content-start gap-2">
            {network.map((n) => <li key={n} className="rounded-full bg-ivory px-4 py-2 text-[15px]">{n}</li>)}
          </ul>
        </div>
      </section>

      <section aria-labelledby="cta-title" className="section">
        <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="cta-title" className="h2">Kennismaken met FEMM?</h2>
            <p className="body mt-3 text-ink/75">Bel <a className="uline whitespace-nowrap" href={site.phoneHref}>{site.phone}</a> of plan een vrijblijvend gesprek.</p>
          </div>
          <Link to="/contact" className="btn btn-primary">Plan een kennismaking</Link>
        </div>
      </section>
    </>
  );
}
