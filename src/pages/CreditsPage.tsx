import { PageHead } from "../components/PageHead";
import { media } from "../content/media";
import { usePageMeta } from "../lib/hooks";

export default function CreditsPage() {
  usePageMeta("Beeldverantwoording", "Bron, maker, licentie en relatie tot FEMM Agency van iedere foto in deze redesign-demo.");
  const list = Object.values(media);
  return (
    <>
      <PageHead
        title="Beeldverantwoording"
        lede="Geen AI-beeld. Bijna alle foto’s zijn gelicentieerde sfeer- en locatiebeelden uit open collecties. Ze tonen de wereld rond FEMM, niet FEMM’s eigen events."
      />
      <section className="on-light section">
        <div className="wrap overflow-x-auto">
          <table className="t-small w-full min-w-[720px] border-collapse text-left">
            <thead>
              {/* taste-skill-ignore: a real data table keeps its rules */}
              <tr className="border-b-2 border-midnight">
                <th scope="col" className="py-3 pr-4">Beeld</th>
                <th scope="col" className="py-3 pr-4">Maker en licentie</th>
                <th scope="col" className="py-3 pr-4">Relatie tot FEMM</th>
                <th scope="col" className="py-3">Bron</th>
              </tr>
            </thead>
            <tbody>
              {list.map((m) => (
                <tr key={m.id} className="border-b border-paper align-top">{/* taste-skill-ignore */}
                  <td className="py-3 pr-4">
                    <img src={`/media/${m.id}-640.webp`} alt="" width={m.w} height={m.h} loading="lazy" className="mb-2 h-auto w-28" />
                    {m.alt}
                  </td>
                  <td className="py-3 pr-4">{m.creator}<br />{m.licenseUrl ? <a className="link-under" href={m.licenseUrl}>{m.license}</a> : m.license}</td>
                  <td className="py-3 pr-4">{m.relation}</td>
                  <td className="py-3"><a className="link-under break-all" href={m.page}>{m.via ?? "bron"}</a></td>
                </tr>
              ))}
              <tr className="align-top">
                <td className="py-3 pr-4">Showreel op de homepage</td>
                <td className="py-3 pr-4">Montage van acht van de foto’s hierboven (CC0, CC BY, CC BY-SA), gemaakt voor deze demo; de montage zelf valt onder CC BY-SA 4.0.</td>
                <td className="py-3 pr-4">Sfeermontage, geen FEMM-project. Geen geluid.</td>
                <td className="py-3">scripts/build-media.py</td>
              </tr>
            </tbody>
          </table>
          <p className="t-small mt-8 max-w-[70ch]">
            Het FEMM-logo is overgenomen van femmagency.nl en niet aangepast. Lettertypen: Archivo en Newsreader (SIL Open
            Font License), lokaal geladen.
          </p>
        </div>
      </section>
    </>
  );
}
