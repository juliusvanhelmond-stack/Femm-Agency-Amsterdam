import { Link } from "react-router-dom";
import { Logo } from "./Header";
import { nav, site } from "../content/site";
import { services } from "../content/services";

export function Footer() {
  return (
    <footer className="dark !bg-night">
      <div className="wrap grid gap-10 pb-10 pt-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="body mt-5 max-w-[30ch] text-ivory/75">Creatief full-service evenementenbureau in Amsterdam.</p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow">Menu</p>
          <ul className="mt-4 space-y-2.5">
            <li><Link className="hover:underline" to="/">Home</Link></li>
            {nav.map((n) => <li key={n.to}><Link className="hover:underline" to={n.to}>{n.label}</Link></li>)}
          </ul>
        </nav>
        <div>
          <p className="eyebrow">Diensten</p>
          <ul className="mt-4 space-y-2.5">
            {services.map((s) => <li key={s.slug}><Link className="hover:underline" to={`/diensten/${s.slug}`}>{s.title}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="eyebrow">Contact</p>
          <ul className="mt-4 space-y-2.5">
            <li><a className="whitespace-nowrap hover:underline" href={site.phoneHref}>{site.phone}</a></li>
            <li><a className="hover:underline" href={`mailto:${site.email}`}>{site.email}</a></li>
            <li className="text-ivory/70">Amsterdam</li>
          </ul>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {site.socials.map((s) => <li key={s.href}><a className="small uline text-ivory/80 hover:text-ivory" href={s.href} target="_blank" rel="noreferrer noopener">{s.label}<span className="sr-only"> (opent in nieuw venster)</span></a></li>)}
          </ul>
        </div>
      </div>
      <div className="wrap">
        <div className="small flex flex-col gap-3 border-t border-ivory/10 py-6 text-ivory/60 md:flex-row md:justify-between">
          <p className="max-w-[70ch]">Onafhankelijke redesign-demo door JUNE Studio, niet de officiële website van FEMM Agency. Officiële site: <a className="uline text-ivory/80" href={site.officialSite}>femmagency.nl</a>.</p>
          <p className="flex flex-wrap gap-x-5 gap-y-2">
            {site.legal.map((l) => <a key={l.href} className="uline" href={l.href}>{l.label}</a>)}
            <Link className="uline" to="/beeldverantwoording">Beeldverantwoording</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
