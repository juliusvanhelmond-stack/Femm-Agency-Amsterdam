import { Link } from "react-router-dom";
import { nav, site } from "../content/site";
import { services } from "../content/services";

export function Footer() {
  return (
    <footer className="on-night relative overflow-hidden" aria-label="Footer">
      <div className="wrap grid12 gap-y-14 pt-[clamp(88px,10vw,160px)]">
        <div className="col-span-12 md:col-span-6">
          <img src="/media/femm-logo.webp" alt="FEMM Agency, Event management & marketing" width={348} height={109} className="h-auto w-[190px]" />
          <p className="t-grace mt-6 max-w-[24ch] text-[clamp(24px,2.2vw,32px)] leading-snug text-ivory">
            Creatief evenementenbureau in Amsterdam. Van eerste idee tot <span lang="en">the day after</span>.
          </p>
        </div>

        <nav aria-label="Footer" className="col-span-6 md:col-span-2 md:col-start-9">
          <ul className="t-ui space-y-3">
            <li><Link className="link-line" to="/">Home</Link></li>
            {nav.map((n) => (
              <li key={n.to}><Link className="link-line" to={n.to}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="col-span-6 md:col-span-2">
          <ul className="t-ui space-y-3">
            {services.map((s) => (
              <li key={s.slug}><Link className="link-line" to={`/expertise/${s.slug}`}>{s.kind}</Link></li>
            ))}
          </ul>
        </div>

        <address className="t-ui col-span-12 not-italic md:col-span-7">
          <a className="link-under block w-fit py-1" href={site.phoneHref}>{site.phone}</a>
          <a className="link-under block w-fit py-1" href={`mailto:${site.email}`}>{site.email}</a>
          <span className="mt-1 block text-lilac">Amsterdam</span>
        </address>
        <ul className="t-ui col-span-12 flex flex-wrap gap-x-6 gap-y-2 md:col-span-5">
          {site.socials.map((s) => (
            <li key={s.href}>
              <a className="link-line" href={s.href} target="_blank" rel="noreferrer noopener">
                {s.label} <span className="sr-only">(opent in nieuw venster)</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="t-small col-span-12 flex flex-col gap-3 text-lilac md:flex-row md:justify-between">
          <p className="max-w-[70ch]">
            Onafhankelijke redesign-demo door JUNE Studio, niet de officiële website van FEMM Agency. Er worden geen
            gegevens verzonden of opgeslagen. Officiële site:{" "}
            <a className="link-under text-ivory" href={site.officialSite}>femmagency.nl</a>.
          </p>
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            {site.legal.map((l) => (
              <a key={l.href} className="link-under" href={l.href}>{l.label}</a>
            ))}
            <Link className="link-under" to="/beeldverantwoording">Beeldverantwoording</Link>
          </p>
        </div>
      </div>

      <p
        aria-hidden
        className="pointer-events-none select-none whitespace-nowrap text-lilac"
        style={{
          fontFamily: "var(--f-display)",
          fontWeight: 600,
          fontSize: "clamp(150px, 34vw, 560px)",
          lineHeight: 0.8,
          letterSpacing: "-0.03em",
          marginTop: "clamp(40px, 5vw, 80px)",
          marginLeft: "calc(var(--gutter) - 0.04em)",
          transform: "translateY(26%)",
          marginBottom: "-0.12em",
        }}
      >
        FEMM
      </p>
    </footer>
  );
}
