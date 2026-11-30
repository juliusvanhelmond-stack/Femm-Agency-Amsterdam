import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { PageHead } from "../components/PageHead";
import { Reveal } from "../components/Reveal";
import { CaseCover } from "../components/Work";
import { caseCategories, cases, type CaseCategory } from "../content/cases";
import { useMediaQuery, usePageMeta } from "../lib/hooks";

/** Work as an index: one row per project, with a preview that follows the row you point at. */
export default function WorkPage() {
  usePageMeta("Werk", "Bruiloften, een zakelijk jubileum en producties die FEMM Agency organiseerde, beschreven door opdrachtgevers, bruidsparen en leveranciers.");
  const [params, setParams] = useSearchParams();
  const filter = (params.get("type") as CaseCategory | null) ?? null;
  const list = filter ? cases.filter((c) => c.category === filter) : cases;
  const [active, setActive] = useState(0);
  const wide = useMediaQuery("(min-width: 1024px)");
  const current = list[Math.min(active, list.length - 1)];
  const set = (v: CaseCategory | null) => {
    setActive(0);
    setParams(v ? { type: v } : {}, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <PageHead title="Werk" lede="Projecten zoals de opdrachtgevers, bruidsparen en leveranciers ze zelf beschreven. Per project staat welke rol FEMM had.">
        <div role="group" aria-label="Filter op soort" className="mt-12 flex flex-wrap gap-2">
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

      <section aria-label="Cases" className="on-light section">
        <div className="wrap grid12 gap-y-10">
          <div className="col-span-12 lg:col-span-7">
            <div className="t-label hidden grid-cols-[1fr_9rem_10rem] gap-6 pb-4 text-[#6b5fa0] lg:grid">
              <span>Project</span><span>Soort</span><span>Rol van FEMM</span>
            </div>
            <ul>
              {list.map((c, i) => (
                <Reveal as="li" key={c.slug} delay={i * 0.04} className="border-t border-midnight/15 last:border-b">
                  <Link
                    to={`/werk/${c.slug}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group grid gap-x-6 gap-y-2 py-7 lg:grid-cols-[1fr_9rem_10rem] lg:items-baseline"
                  >
                    {wide ? null : (
                      <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-[12px]">
                        <CaseCover c={c} sizes="100vw" />
                      </div>
                    )}
                    <span>
                      <span className="block font-display text-[clamp(26px,2.4vw,38px)] font-light leading-tight transition-colors duration-300 group-hover:text-[#6b5fa0]">
                        {c.title} <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                      </span>
                      <span className="t-small mt-1 block text-[#3a335a]">{c.client}</span>
                    </span>
                    <span className="t-ui text-[15px]">{c.categoryLabel}</span>
                    <span className="t-ui text-[15px]">{c.role}</span>
                  </Link>
                </Reveal>
              ))}
            </ul>
            <p className="t-small mt-10 max-w-[62ch] text-[#3a335a]">
              Publieks- en privé-evenementen staan hier nog niet: daarvan is in openbare bronnen geen project met een
              bevestigde rol van FEMM gevonden. FEMM kan die aanvullen.
            </p>
          </div>

          <aside aria-hidden className="col-span-4 col-start-9 hidden lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-night">
                {current ? <CaseCover key={current.slug} c={current} sizes="30vw" className="animate-[fadeUp_500ms_var(--ease-out)_both]" /> : null}
              </div>
              {current ? (
                <p className="t-small mt-3 text-[#3a335a]">
                  {current.cover ? "Locatiefoto, geen foto van het event zelf." : "Nog geen beeld van dit event."}
                </p>
              ) : null}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
