import { Briefing } from "../components/Briefing";
import { PageHead } from "../components/PageHead";
import { site } from "../content/site";
import { usePageMeta } from "../lib/hooks";

export default function ContactPage() {
  usePageMeta("Contact", "Neem contact op met FEMM Agency in Amsterdam: stel je eventbriefing samen, mail info@femmagency.nl of bel +31 6 41 84 42 98.");
  return (
    <>
      <PageHead label="Contact" title={["Let’s", <em key="m">meet.</em>]} lede="Een evenement op de planning? Laten we samen iets onvergetelijks creëren.">
        <dl className="mt-14 grid gap-8 sm:grid-cols-3">
          <div><dt className="label text-lilac">Bel</dt><dd className="h-sm mt-3"><a className="ulink whitespace-nowrap" href={site.phoneHref}>{site.phone}</a></dd></div>
          <div><dt className="label text-lilac">Mail</dt><dd className="h-sm mt-3"><a className="ulink" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          <div><dt className="label text-lilac">Volg</dt><dd className="mt-4 flex flex-wrap gap-x-5 gap-y-2">{site.socials.map((s) => <a key={s.href} className="ulink" href={s.href} target="_blank" rel="noreferrer noopener">{s.label}</a>)}</dd></div>
        </dl>
      </PageHead>
      <Briefing />
    </>
  );
}
