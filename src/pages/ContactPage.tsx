import { Briefing } from "../components/Briefing";
import { PageHead } from "../components/PageHead";
import { site } from "../content/site";
import { usePageMeta } from "../lib/hooks";

export default function ContactPage() {
  usePageMeta("Contact", "Neem contact op met FEMM Agency in Amsterdam: stel je eventbriefing samen, mail info@femmagency.nl of bel +31 6 41 84 42 98.");
  return (
    <>
      <PageHead eyebrow="Contact" title="Laten we kennismaken" lede="Een evenement op de planning? Vertel wat je in gedachten hebt, dan denken we vrijblijvend met je mee.">
        <dl className="mt-10 grid max-w-[900px] gap-6 sm:grid-cols-3">
          <div><dt className="small text-ink/55">Bellen</dt><dd className="mt-1 font-semibold"><a className="uline whitespace-nowrap" href={site.phoneHref}>{site.phone}</a></dd></div>
          <div><dt className="small text-ink/55">Mailen</dt><dd className="mt-1 font-semibold"><a className="uline" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          <div><dt className="small text-ink/55">Volgen</dt><dd className="mt-1 flex flex-wrap gap-x-4 gap-y-1 font-semibold">{site.socials.map((s) => <a key={s.href} className="uline" href={s.href} target="_blank" rel="noreferrer noopener">{s.label}</a>)}</dd></div>
        </dl>
      </PageHead>
      <Briefing />
    </>
  );
}
