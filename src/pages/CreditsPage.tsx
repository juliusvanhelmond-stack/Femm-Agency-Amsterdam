import { PageHead } from "../components/PageHead";
import { media } from "../content/media";
import { usePageMeta } from "../lib/hooks";

export default function CreditsPage() {
  usePageMeta("Beeldverantwoording", "Bron, maker, licentie en relatie tot FEMM Agency van iedere foto in deze redesign-demo.");
  return (
    <>
      <PageHead label="Beeldverantwoording" title={["Waar de beelden", <em key="v">vandaan komen.</em>]} lede="Geen AI-beeld. Bijna alle foto’s zijn gelicentieerde sfeer- en locatiebeelden uit open collecties. Ze tonen de wereld rond FEMM, niet FEMM’s eigen events." />
      <section className="light section">
        <div className="wrap overflow-x-auto">
          <table className="small w-full min-w-[760px] border-collapse text-left">
            <thead><tr className="border-b-2 border-ink"><th scope="col" className="py-3 pr-4">Beeld</th><th scope="col" className="py-3 pr-4">Maker en licentie</th><th scope="col" className="py-3 pr-4">Relatie tot FEMM</th><th scope="col" className="py-3">Bron</th></tr></thead>
            <tbody>
              {Object.values(media).map((m) => (
                <tr key={m.id} className="border-b border-ink/10 align-top">
                  <td className="py-3 pr-4"><img src={`/media/${m.id}-640.webp`} alt="" width={m.w} height={m.h} loading="lazy" className="mb-2 h-auto w-28 rounded" />{m.alt}</td>
                  <td className="py-3 pr-4">{m.creator}<br />{m.licenseUrl ? <a className="uline" href={m.licenseUrl}>{m.license}</a> : m.license}</td>
                  <td className="py-3 pr-4">{m.relation}</td>
                  <td className="py-3"><a className="uline break-all" href={m.page}>{m.via ?? "bron"}</a></td>
                </tr>
              ))}
              <tr className="align-top"><td className="py-3 pr-4">Sfeermontage op de homepage</td><td className="py-3 pr-4">Montage van acht foto’s hierboven (CC0, CC BY, CC BY-SA); de montage valt onder CC BY-SA 4.0.</td><td className="py-3 pr-4">Sfeermontage, geen FEMM-project. Geen geluid.</td><td className="py-3">scripts/build-media.py</td></tr>
            </tbody>
          </table>
          <p className="small mt-8 max-w-[72ch]">Het FEMM-logo is overgenomen van femmagency.nl en niet aangepast. Lettertypen: Instrument Serif en Inter (SIL Open Font License), lokaal geladen. Interactieve componenten Zoom Parallax (@shaban) en Scroll Stacking Cards (@kedhareswer) via 21st.dev, aangepast aan de huisstijl.</p>
        </div>
      </section>
    </>
  );
}
