import { Briefing } from "../components/Briefing";
import { PageHead } from "../components/PageHead";
import { site } from "../content/site";
import { usePageMeta } from "../lib/hooks";

export default function ContactPage() {
  usePageMeta("Contact", "Neem contact op met FEMM Agency in Amsterdam: maak je briefing, mail info@femmagency.nl of bel +31 6 41 84 42 98.");
  return (
    <>
      <PageHead title="Vertel je idee." lede="Een paar regels zijn genoeg. Mirjam neemt contact met je op voor een persoonlijk, vrijblijvend gesprek." />
      <section aria-label="Briefing en direct contact" className="on-light section">
        <div className="wrap grid12 gap-y-14">
          <div className="col-span-12 lg:col-span-7">
            <h2 className="sr-only">Je briefing</h2>
            <Briefing />
          </div>
          <aside aria-labelledby="direct-t" className="col-span-12 lg:col-span-4 lg:col-start-9">
            <div className="bg-midnight p-8 text-ivory md:p-10">
              <h2 id="direct-t" className="t-caps text-spot">Liever direct?</h2>
              <p className="mt-6">
                <span className="t-small block text-lilac">Mail</span>
                <a className="link-under font-display text-[22px]" href={`mailto:${site.email}`}>{site.email}</a>
              </p>
              <p className="mt-6">
                <span className="t-small block text-lilac">Bel</span>
                <a className="link-under font-display text-[22px]" href={site.phoneHref}>{site.phone}</a>
              </p>
              <p className="t-small mt-8 text-lilac">
                {site.socials.map((s, i) => (
                  <span key={s.href}>
                    <a className="link-under text-ivory" href={s.href} target="_blank" rel="noreferrer noopener">{s.label}</a>
                    {i < site.socials.length - 1 ? " · " : ""}
                  </span>
                ))}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
