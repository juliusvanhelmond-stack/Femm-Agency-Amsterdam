import { Link } from "react-router-dom";
import { PageHead } from "../components/PageHead";
import { Reveal } from "../components/Reveal";
import { network, phases, promises, shownNames, site } from "../content/site";
import { usePageMeta } from "../lib/hooks";

/** Over FEMM: the person, the method as a timeline, the promises, the network. No big photo blocks. */
export default function AboutPage() {
  usePageMeta("Over FEMM", "Over Mirjam en FEMM Agency: ruim 15 jaar ervaring in evenementenorganisatie en een werkwijze in drie fasen: Inspiratie, Creatie, Organisatie.");
  return (
    <>
      <PageHead title="Over FEMM" lede="Bij FEMM Agency draait alles om beleving, met je gasten in het middelpunt. Van concept tot “the day after”." />

      {/* the person */}
      <section aria-labelledby="mirjam-t" className="on-light section">
        <div className="wrap grid12 gap-y-10">
          <div className="col-span-12 md:col-span-5">
            <p className="t-label text-[#6b5fa0]">Het gezicht van FEMM</p>
            <h2 id="mirjam-t" className="t-head mt-5">Mirjam</h2>
            <dl className="mt-10 grid grid-cols-3 gap-6">
              <div><dt className="t-label text-[#6b5fa0]">Plek</dt><dd className="t-ui mt-2">Amsterdam</dd></div>
              <div><dt className="t-label text-[#6b5fa0]">Ervaring</dt><dd className="t-ui mt-2">Ruim 15 jaar</dd></div>
              <div><dt className="t-label text-[#6b5fa0]">Bel</dt><dd className="t-ui mt-2"><a className="link-under" href={site.phoneHref}>{site.phone}</a></dd></div>
            </dl>
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <p className="t-statement">
              Opdrachtgevers, bruidsparen en leveranciers noemen in hun reviews steeds hetzelfde: rust onder druk, heldere
              communicatie, creatieve ideeën en oog voor het kleinste detail.
            </p>
            <p className="t-body mt-6 text-[#3a335a]">
              FEMM is een creatief full-service evenementenbureau. Per opdracht wordt het juiste team leveranciers
              samengesteld uit een vast netwerk van specialisten. Jij houdt één aanspreekpunt.
            </p>
          </div>
        </div>
      </section>

      {/* the method, as a timeline */}
      <section id="werkwijze" aria-labelledby="ww-title" className="section scroll-mt-20 bg-midnight text-ivory">
        <div className="wrap">
          <p className="t-label text-spot">Werkwijze</p>
          <h2 id="ww-title" className="t-head mt-5 max-w-[18ch]">Drie fasen, één aanspreekpunt</h2>
          <ol className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
            <span aria-hidden className="absolute left-[7px] top-2 hidden h-px w-full bg-spot/40 md:block" />
            {phases.map((p, i) => (
              <Reveal as="li" key={p.name} delay={i * 0.1} className="relative pl-8 md:pl-0 md:pt-10">
                <span aria-hidden className="absolute left-0 top-1 h-[15px] w-[15px] rounded-full bg-spot md:top-[1px]" />
                <span aria-hidden className="absolute bottom-0 left-[7px] top-6 w-px bg-spot/40 md:hidden" />
                <p className="t-label text-spot">Fase {i + 1}</p>
                <h3 className="mt-3 font-display text-[clamp(30px,2.8vw,42px)] font-light">{p.name}</h3>
                <p className="t-statement mt-4 text-[clamp(19px,1.6vw,24px)]">{p.short}</p>
                {p.long.map((t) => <p key={t} className="t-body mt-4 text-ivory/85">{t}</p>)}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* the promises */}
      <section aria-labelledby="why-t" className="on-paper section">
        <div className="wrap">
          <p className="t-label text-[#6b5fa0]">Waarom FEMM</p>
          <h2 id="why-t" className="t-head mt-5">Acht beloftes</h2>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((p, i) => (
              <Reveal as="li" key={p} delay={(i % 4) * 0.05} className="rounded-[18px] bg-ivory p-7">
                <p className="font-display text-[22px] font-light leading-snug">{p}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* the network and the names */}
      <section aria-labelledby="net-t" className="on-light section">
        <div className="wrap grid12 gap-y-14">
          <div className="col-span-12 md:col-span-5">
            <p className="t-label text-[#6b5fa0]">Netwerk</p>
            <h2 id="net-t" className="t-head mt-5">Per opdracht het juiste team</h2>
            <ul className="mt-10 flex flex-wrap gap-2">
              {network.map((n) => (
                <li key={n} className="t-ui rounded-full bg-paper px-4 py-2 text-[15px]">{n}</li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <p className="t-label text-[#6b5fa0]">Namen en locaties op femmagency.nl</p>
            <ul className="mt-6 columns-2 gap-8">
              {shownNames.map((n) => (
                <li key={n.name} className="t-ui break-inside-avoid border-b border-midnight/10 py-2.5 text-[16px]">{n.name}</li>
              ))}
            </ul>
            <p className="t-small mt-6 text-[#3a335a]">
              De rol verschilt per naam (locatie, opdrachtgever, partner of productie) en is hier niet ingevuld.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-midnight py-24 text-ivory">
        <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="t-head max-w-[16ch]">Maak kennis met FEMM</p>
          <Link to="/contact" className="btn btn-spot">Plan een kennismaking <span className="btn-arrow" aria-hidden>→</span></Link>
        </div>
      </section>
    </>
  );
}
