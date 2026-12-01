import { useSearchParams } from "react-router-dom";
import { PageHead } from "../components/PageHead";
import { CaseCard } from "../components/Cards";
import { Reveal } from "../components/Reveal";
import { caseCategories, cases, type CaseCategory } from "../content/cases";
import { usePageMeta } from "../lib/hooks";

export default function ProjectsPage() {
  usePageMeta("Projecten", "Bruiloften, een zakelijk jubileum en producties van FEMM Agency, beschreven door opdrachtgevers, bruidsparen en leveranciers.");
  const [params, setParams] = useSearchParams();
  const filter = (params.get("type") as CaseCategory | null) ?? null;
  const list = filter ? cases.filter((c) => c.category === filter) : cases;
  const set = (v: CaseCategory | null) => setParams(v ? { type: v } : {}, { replace: true, preventScrollReset: true });

  return (
    <>
      <PageHead eyebrow="Projecten" title="Momenten die bleven hangen" lede="Projecten zoals opdrachtgevers, bruidsparen en leveranciers ze zelf beschreven, met per project de rol die FEMM had." />
      <section aria-label="Projecten" className="section !pt-12">
        <div className="wrap">
          <div role="group" aria-label="Filter op soort" className="flex flex-wrap gap-2">
            <button type="button" aria-pressed={!filter} onClick={() => set(null)} className="btn btn-ghost !min-h-[40px] !px-4 !text-[14.5px]">Alles</button>
            {caseCategories.map((c) => (
              <button key={c.id} type="button" aria-pressed={filter === c.id} onClick={() => set(c.id)} className="btn btn-ghost !min-h-[40px] !px-4 !text-[14.5px]">{c.label}</button>
            ))}
          </div>
          <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((c, k) => <Reveal as="li" key={c.slug} delay={(k % 3) * 0.08}><CaseCard c={c} parallax /></Reveal>)}
          </ul>
          <p className="small mt-12 max-w-[64ch] text-ink/55">De foto’s tonen de locaties, niet de events zelf. Publieks- en privé-evenementen volgen: daarvan is in openbare bronnen nog geen project met een bevestigde rol van FEMM gevonden.</p>
        </div>
      </section>
    </>
  );
}
