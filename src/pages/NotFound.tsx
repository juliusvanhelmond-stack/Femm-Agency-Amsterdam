import { Link } from "react-router-dom";
import { PageHead } from "../components/PageHead";
import { usePageMeta } from "../lib/hooks";

export default function NotFound() {
  usePageMeta("Pagina niet gevonden", "Deze pagina bestaat niet. Ga terug naar de homepage van de FEMM Agency-demo.");
  return (
    <PageHead eyebrow="Pagina niet gevonden" title="Deze pagina is er niet" lede="Misschien is ze verplaatst. Via de homepage vind je snel je weg.">
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4"><Link to="/" className="btn btn-primary">Naar de homepage</Link><Link to="/projecten" className="tlink">Bekijk projecten</Link></div>
    </PageHead>
  );
}
