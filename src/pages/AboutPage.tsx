import { Link } from "react-router-dom";
import { PageHead } from "../components/PageHead";
import { Arrow, Reveal } from "../components/Reveal";
import { network, phases, promises, site } from "../content/site";
import { usePageMeta } from "../lib/hooks";

export default function AboutPage() {
  usePageMeta("Over FEMM", "Over Mirjam en FEMM Agency: ruim 15 jaar ervaring in evenementenorganisatie en een werkwijze in drie fasen: Inspiratie, Creatie, Organisatie.");
  return (
    <>
      <PageHead label="Over FEMM" title={["Alles draait om", <em key="b">beleving.</em>]} lede="Met je gasten in het middelpunt. Van concept tot “the day after”." />

      <section aria-labelledby="mirjam-t" className="light section">
        <div className="wrap grid12 gap-y-12">
          <div className="col-span-12 md:col-span-5">
            <p className="label text-mauve">Het gezicht van FEMM</p>
            <h2 id="mirjam-t" className="h-xl mt-6 italic">Mirjam</h2>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-6">
              <div><dt className="label text-mauve">Plek</dt><dd className="mt-2">Amsterdam</dd></div>
              <div><dt className="label text-mauve">Ervaring</dt><dd className="mt-2">Ruim 15 jaar</dd></div>
              <div><dt className="label text-mauve">Bel</dt><dd className="mt-2"><a className="uline whitespace-nowrap" href={site.phoneHref}>{site.phone}</a></dd></div>
            </dl>
          </div>
          <Reveal className="col-span-12 md:col-span-6 md:col-start-7 md:self-end">
            <p className="h-sm">Opdrachtgevers, bruidsparen en leveranciers noemen steeds hetzelfde: rust onder druk, heldere communicatie, creatieve ideeën en oog voor het kleinste detail.</p>
            <p className="body mt-6 text-ink/75">FEMM is een creatief full-service evenementenbureau. Per opdracht wordt het juiste team leveranciers samengesteld uit een vast netwerk van specialisten. Jij houdt één aanspreekpunt.</p>
          </Reveal>
        </div>
      </section>

      <section id="werkwijze" aria-labelledby="ww-t" className="section scroll-mt-20 bg-ink">
        <div className="wrap">
          <p className="label text-gold">Werkwijze</p>
          <h2 id="ww-t" className="h-lg mt-6 max-w-[16ch]">Drie fasen, <em>één aanspreekpunt.</em></h2>
          <ol className="relative mt-20 grid gap-14 md:grid-cols-3 md:gap-10">
            <span aria-hidden className="absolute left-[6px] top-2 hidden h-px w-full bg-gold/40 md:block" />
            {phases.map((p, i) => (
              <Reveal as="li" key={p.name} delay={i * 0.12} className="relative pl-10 md:pl-0 md:pt-12">
                <span aria-hidden className="absolute left-0 top-1 h-[13px] w-[13px] rounded-full bg-gold md:top-[2px]" />
                <span aria-hidden className="absolute bottom-0 left-[6px] top-6 w-px bg-gold/40 md:hidden" />
                <p className="label text-gold">Fase {i + 1}</p>
                <h3 className="h-md mt-4 italic">{p.name}</h3>
                <p className="lead mt-5">{p.short}</p>
                {p.long.map((t) => <p key={t} className="body mt-4 text-ivory/75">{t}</p>)}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="why-t" className="bone section">
        <div className="wrap">
          <p className="label text-mauve">Waarom FEMM</p>
          <h2 id="why-t" className="h-lg mt-6">Acht <em>beloftes</em></h2>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((p, i) => (
              <Reveal as="li" key={p} delay={(i % 4) * 0.06} className="rounded-[22px] bg-ivory p-8">
                <p className="display text-[44px] italic leading-none text-mauve">{String(i + 1).padStart(2, "0")}</p>
                <p className="h-sm mt-6 text-[24px]">{p}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="net-t" className="light section">
        <div className="wrap grid12 gap-y-10">
          <div className="col-span-12 md:col-span-5">
            <p className="label text-mauve">Netwerk</p>
            <h2 id="net-t" className="h-lg mt-6">Per opdracht het <em>juiste team</em></h2>
          </div>
          <ul className="col-span-12 flex flex-wrap content-end gap-3 md:col-span-6 md:col-start-7">
            {network.map((n) => <li key={n} className="rounded-full px-5 py-3 ring-1 ring-ink/20">{n}</li>)}
          </ul>
        </div>
      </section>

      <section className="bg-ink py-24">
        <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="h-lg max-w-[14ch]">Maak kennis met <em>FEMM.</em></p>
          <Link to="/contact" className="btn btn-gold">Let’s meet <Arrow /></Link>
        </div>
      </section>
    </>
  );
}
