import { Briefing } from "../components/Briefing";
import { Img } from "../components/Img";
import { media } from "../content/media";
import { PageHead } from "../components/PageHead";
import { site } from "../content/site";
import { usePageMeta } from "../lib/hooks";

export default function ContactPage() {
  usePageMeta("Contact en eventbriefing", "Neem contact op met FEMM Agency in Amsterdam: bel +31 6 41 84 42 98, mail info@femmagency.nl of stel je eventbriefing samen.");
  return (
    <>
      <PageHead title="Let’s meet." lede="Een evenement op de planning? Laten we samen iets onvergetelijks creëren.">
        <div className="t-ui mt-12 grid gap-8 sm:grid-cols-3">
          <p><span className="block text-lilac">Bel</span><a className="link-under text-[22px]" href={site.phoneHref}>{site.phone}</a></p>
          <p><span className="block text-lilac">Mail</span><a className="link-under text-[22px]" href={`mailto:${site.email}`}>{site.email}</a></p>
          <p><span className="block text-lilac">Volg</span>
            {site.socials.map((s, i) => (
              <span key={s.href}><a className="link-under text-[22px]" href={s.href} target="_blank" rel="noreferrer noopener">{s.label}</a>{i < site.socials.length - 1 ? ", " : ""}</span>
            ))}
          </p>
        </div>
      </PageHead>
      <figure className="relative h-[56svh] min-h-[320px] overflow-hidden bg-night">
        <Img id="canal-night" sizes="100vw" className="absolute inset-0" />
        <figcaption className="wrap t-small absolute bottom-3 left-0 text-ivory">Amsterdam bij nacht, sfeerbeeld. {media["canal-night"].credit}.</figcaption>
      </figure>
      <Briefing />
    </>
  );
}
