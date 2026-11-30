import { Link } from "react-router-dom";
import { PageHead } from "../components/PageHead";
import { usePageMeta } from "../lib/hooks";

export default function NotFound() {
  usePageMeta("Pagina niet gevonden", "Deze pagina bestaat niet. Ga terug naar de homepage van de FEMM Agency-demo.");
  return (
    <PageHead label="404" title={["Deze pagina", <em key="n">is er niet.</em>]} lede="Misschien verplaatst, misschien nooit gemaakt.">
      <div className="mt-10 flex flex-wrap gap-3"><Link to="/" className="btn btn-gold">Naar de homepage</Link><Link to="/werk" className="btn btn-line text-ivory">Bekijk het werk</Link></div>
    </PageHead>
  );
}
