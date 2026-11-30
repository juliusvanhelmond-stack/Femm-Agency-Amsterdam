import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { PageHead } from "../components/PageHead";
import { Reveal } from "../components/Reveal";
import { CaseCover } from "../components/CaseCover";
import { caseCategories, cases, type CaseCategory } from "../content/cases";
import { useMediaQuery, usePageMeta } from "../lib/hooks";
import { useCaseCursor } from "../components/ui/case-cursor";

/** Work as an index: one row per project, a preview that follows the row you point at. With a mouse a
 *  gold "Bekijk de case" label follows the cursor over the rows and the preview photo zooms in softly. */
export default function WorkPage() {
  usePageMeta("Werk", "Bruiloften, een zakelijk jubileum en producties van FEMM Agency, beschreven door opdrachtgevers, bruidsparen en leveranciers.");
  const [params, setParams] = useSearchParams();
  const filter = (params.get("type") as CaseCategory | null) ?? null;
  const list = filter ? cases.filter((c) => c.category === filter) : cases;
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(false);
  const cursor = useCaseCursor();
  const wide = useMediaQuery("(min-width: 1024px)");
  const current = list[Math.min(active, list.length - 1)];
  const set = (v: CaseCategory | null) => { setActive(0); setParams(v ? { type: v } : {}, { replace: true, preventScrollReset: true }); };

  return (
    <>
      <PageHead label="Werk" title={["Momenten die", <em key="b">bleven hangen.</em>]} lede="Projecten zoals opdrachtgevers, bruidsparen en leveranciers ze zelf beschreven. Per project staat welke rol FEMM had.">
        <div role="group" aria-label="Filter op soort" className="mt-12 flex flex-wrap gap-2">
          <button type="button" aria-pressed={!filter} onClick={() => set(null)} className={`btn ${!filter ? "btn-gold" : "btn-line text-ivory"}`}>Alles <span className="tabular-nums">({cases.length})</span></button>
          {caseCategories.map((c) => (
            <button key={c.id} type="button" aria-pressed={filter === c.id} onClick={() => set(c.id)} className={`btn ${filter === c.id ? "btn-gold" : "btn-line text-ivory"}`}>
              {c.label} <span className="tabular-nums">({cases.filter((x) => x.category === c.id).length})</span>
            </button>
          ))}
        </div>
      </PageHead>
      <section aria-label="Cases" className="light section">
        <div className="wrap grid12 gap-y-10">
          <div className="col-span-12 lg:col-span-7">
            <div className="label hidden grid-cols-[1fr_9rem_11rem] gap-6 pb-5 text-mauve lg:grid"><span>Project</span><span>Soort</span><span>Rol van FEMM</span></div>
            <ul {...cursor.bind} onPointerEnter={() => setHover(true)} onPointerLeave={() => { setHover(false); cursor.bind.onPointerLeave?.(); }}>
              {list.map((c, i) => (
                <Reveal as="li" key={c.slug} delay={i * 0.05} className="border-t border-ink/15 last:border-b">
                  <Link to={`/werk/${c.slug}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} className="group grid gap-x-6 gap-y-2 rounded-[6px] py-8 lg:grid-cols-[1fr_9rem_11rem] lg:items-baseline">
                    {wide ? null : <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-[16px]"><CaseCover c={c} sizes="100vw" /></div>}
                    <span>
                      <span className="h-sm block transition-[transform,color] duration-500 group-hover:translate-x-2 group-hover:text-mauve">{c.title}</span>
                      <span className="small mt-1 block text-ink/60">{c.client}</span>
                    </span>
                    <span className="small">{c.categoryLabel}</span>
                    <span className="small">{c.role}</span>
                  </Link>
                </Reveal>
              ))}
            </ul>
            <p className="small mt-10 max-w-[62ch] text-ink/65">Publieks- en privé-evenementen volgen: daarvan is in openbare bronnen nog geen project met een bevestigde rol van FEMM gevonden.</p>
          </div>
          {wide && current ? (
            <aside aria-hidden className="col-span-4 col-start-9">
              <div className="sticky top-28">
                <div className={`relative aspect-[4/5] overflow-hidden rounded-[24px] bg-plum ${hover ? "show-label" : ""}`}>
                  <CaseCover key={current.slug} c={current} sizes="30vw" zoom={hover} className="animate-[rise_600ms_cubic-bezier(0.22,1,0.36,1)_both]" />
                  {cursor.staticLabel ? <span className="case-cursor-static">Bekijk<br />de case</span> : null}
                </div>
                <p className="small mt-3 text-ink/60">{current.cover ? "Locatiefoto, geen foto van het event zelf." : "Nog geen beeld van dit event."}</p>
              </div>
            </aside>
          ) : null}
        </div>
      </section>
      {cursor.label}
    </>
  );
}
