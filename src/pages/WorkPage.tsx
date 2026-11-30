import { Link, useSearchParams } from "react-router-dom";
import { PageHead } from "../components/PageHead";
import { Reveal } from "../components/Reveal";
import { CaseCover } from "../components/Work";
import { NamesParagraph } from "../components/HomeSections";
import { caseCategories, cases, type CaseCategory } from "../content/cases";
import { usePageMeta } from "../lib/hooks";

export default function WorkPage() {
  usePageMeta("Werk en cases", "Bruiloften, een zakelijk jubileum en producties die FEMM Agency organiseerde, op basis van reviews van opdrachtgevers, bruidsparen en leveranciers.");
  const [params, setParams] = useSearchParams();
  const filter = (params.get("type") as CaseCategory | null) ?? null;
  const list = filter ? cases.filter((c) => c.category === filter) : cases;
  const set = (v: CaseCategory | null) => setParams(v ? { type: v } : {}, { replace: true, preventScrollReset: true });

  return (
    <>
      <PageHead
        title="Werk"
        lede="Zes projecten, beschreven door wie erbij was. Per case staat welke rol FEMM had."
      >
        <div role="group" aria-label="Filter op type" className="mt-12 flex flex-wrap gap-2">
          <button type="button" aria-pressed={!filter} onClick={() => set(null)} className={`btn ${!filter ? "btn-spot" : "btn-quiet"}`}>
            Alles <span className="tabular-nums">({cases.length})</span>
          </button>
          {caseCategories.map((c) => {
            const n = cases.filter((x) => x.category === c.id).length;
            return (
              <button key={c.id} type="button" aria-pressed={filter === c.id} onClick={() => set(c.id)} className={`btn ${filter === c.id ? "btn-spot" : "btn-quiet"}`}>
                {c.label} <span className="tabular-nums">({n})</span>
              </button>
            );
          })}
        </div>
      </PageHead>

      <section aria-label="Cases" className="bg-midnight pb-[var(--section)]">
        <ul className="wrap grid12 gap-y-20">
          {list.map((c, i) => {
            const wide = i % 3 === 0;
            return (
              <Reveal as="li" key={c.slug} className={wide ? "col-span-12 md:col-span-8" : `col-span-12 md:col-span-5 ${i % 3 === 1 ? "md:col-start-1" : "md:col-start-8 md:mt-[12vw]"}`}>
                <Link to={`/werk/${c.slug}`} className="zoom-host group block">
                  <div className={`relative overflow-hidden bg-night ${wide ? "aspect-[16/10]" : "aspect-[4/5]"}`}>
                    <CaseCover c={c} sizes={wide ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 42vw, 100vw"} priority={i === 0} />
                  </div>
                  <h2 className="mt-5 font-display text-[clamp(26px,2.4vw,38px)] font-semibold leading-tight tracking-[-0.02em] [font-stretch:82%]">
                    <span className="link-line">{c.title}</span>
                  </h2>
                  <p className="t-small mt-2 text-lilac">{c.categoryLabel} · {c.client} · Rol van FEMM: {c.role}</p>
                  <p className="t-body mt-3 max-w-[52ch]">{c.lead}</p>
                </Link>
              </Reveal>
            );
          })}
        </ul>
        <p className="wrap t-small mt-20 max-w-[70ch] text-lilac">
          Publieksevenementen en privé-evenementen staan hier niet als filter: daarvoor is in de openbare bronnen nog geen
          case met een bevestigde rol van FEMM gevonden.
        </p>
      </section>
      <NamesParagraph />
    </>
  );
}
