import { Link } from "react-router-dom";
import { Logo } from "./Header";
import { nav, site } from "../content/site";
import { services } from "../content/services";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night text-ivory">
      <div className="wrap grid12 gap-y-14 pb-10 pt-[clamp(80px,9vw,140px)]">
        <div className="col-span-12 md:col-span-4">
          <Logo className="!w-[190px]" />
          <p className="h-sm mt-8 max-w-[22ch] text-ivory/90">Creatief full-service evenementenbureau in Amsterdam.</p>
        </div>
        <nav aria-label="Footer" className="col-span-6 md:col-span-2 md:col-start-6">
          <p className="label text-lilac">Menu</p>
          <ul className="mt-5 space-y-3">
            <li><Link className="ulink" to="/">Home</Link></li>
            {nav.map((n) => <li key={n.to}><Link className="ulink" to={n.to}>{n.label}</Link></li>)}
          </ul>
        </nav>
        <div className="col-span-6 md:col-span-2">
          <p className="label text-lilac">Expertise</p>
          <ul className="mt-5 space-y-3">
            {services.map((s) => <li key={s.slug}><Link className="ulink" to={`/expertise/${s.slug}`}>{s.kind}</Link></li>)}
          </ul>
        </div>
        <div className="col-span-12 md:col-span-3">
          <p className="label text-lilac">Contact</p>
          <ul className="mt-5 space-y-3">
            <li><a className="ulink whitespace-nowrap" href={site.phoneHref}>{site.phone}</a></li>
            <li><a className="ulink" href={`mailto:${site.email}`}>{site.email}</a></li>
            <li className="text-lilac">Amsterdam</li>
            {site.socials.map((s) => <li key={s.href}><a className="ulink" href={s.href} target="_blank" rel="noreferrer noopener">{s.label}<span className="sr-only"> (opent in nieuw venster)</span></a></li>)}
          </ul>
        </div>
        <div className="small col-span-12 flex flex-col gap-4 border-t border-ivory/10 pt-8 text-lilac md:flex-row md:justify-between">
          <p className="max-w-[72ch]">Onafhankelijke redesign-demo door JUNE Studio, niet de officiële website van FEMM Agency. Er worden geen gegevens verzonden of opgeslagen. Officiële site: <a className="uline text-ivory" href={site.officialSite}>femmagency.nl</a>.</p>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            {site.legal.map((l) => <a key={l.href} className="uline" href={l.href}>{l.label}</a>)}
            <Link className="uline" to="/beeldverantwoording">Beeldverantwoording</Link>
          </p>
        </div>
      </div>
      <p aria-hidden className="display pointer-events-none select-none whitespace-nowrap text-center text-[30vw] leading-[0.75] text-plum" style={{ marginBottom: "-0.14em" }}>
        <span className="italic">femm</span>
      </p>
    </footer>
  );
}
