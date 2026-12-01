import { useEffect, useId, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Arrow } from "./Reveal";
import { site } from "../content/site";

const types = ["Publieksevenement", "Bedrijfsevenement", "Bruiloft", "Privé-evenement", "Marketing en communicatie"];
const sizes = ["Tot 50 gasten", "50 tot 150 gasten", "150 tot 500 gasten", "Meer dan 500 gasten", "Weet ik nog niet"];
type Errors = Partial<Record<"type" | "name" | "email" | "message", string>>;

const nlDate = (v: string) => (v ? new Date(v + "T12:00:00").toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : "");

/**
 * Event briefing. Nothing is sent from this site: "Open als e-mail" opens a mailto: draft to FEMM with
 * the briefing, and the visitor decides whether to send it. No sent-confirmation without a real backend.
 * The draaiboek card on the right writes itself as you fill in the form.
 */
export function Briefing({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const [params] = useSearchParams();
  const uid = useId();
  const form = useRef<HTMLFormElement>(null);
  const [type, setType] = useState("");
  const [date, setDate] = useState("");
  const [size, setSize] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);
  const preset = params.get("type");
  useEffect(() => {
    if (preset && types.includes(preset)) setType(preset);
  }, [preset]);

  const first = name.trim().split(" ")[0];
  const subject = `Eventbriefing: ${type || "evenement"}${name.trim() ? ` – ${name.trim()}` : ""}`;
  const body = [`Type event: ${type || "-"}`, `Gewenste datum: ${date ? nlDate(date) : "nog open"}`, `Omvang: ${size || "nog open"}`, `Naam: ${name.trim() || "-"}`, `E-mail: ${email.trim() || "-"}`, "", message.trim()].join("\n");
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e: Errors = {};
    if (!type) e.type = "Kies het soort event.";
    if (!name.trim()) e.name = "Vul je naam in.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) e.email = "Vul een geldig e-mailadres in, bijvoorbeeld naam@bedrijf.nl.";
    if (message.trim().length < 10) e.message = "Vertel in een paar woorden wat je in gedachten hebt.";
    setErrors(e);
    const bad = Object.keys(e)[0];
    if (bad) {
      form.current?.querySelector<HTMLElement>(`[data-field="${bad}"]`)?.focus();
      setOpened(false);
      return;
    }
    window.location.href = mailto;
    setOpened(true);
  };
  const id = (n: string) => `${uid}-${n}`;
  const err = (k: keyof Errors) => (errors[k] ? <p id={id(`${k}-err`)} className="field-error" role="alert">{errors[k]}</p> : null);
  const H = headingLevel;

  return (
    <section id="briefing" aria-labelledby={id("t")} className="section scroll-mt-20">
      <div className="wrap grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div>
          <H id={id("t")} className="h2">Vertel ons over je event</H>
          <p className="body mt-3 max-w-[52ch] text-ink/75">Vul in wat je al weet. Een budget hoeft nog niet: dat bespreken we in de kennismaking.</p>

          <form ref={form} noValidate onSubmit={submit} className="mt-10 space-y-7" aria-describedby={id("privacy")}>
            <fieldset aria-describedby={errors.type ? id("type-err") : undefined}>
              <legend className="mb-3 font-medium">Wat voor event? <span className="font-normal text-ink/55">(verplicht)</span></legend>
              <div className="flex flex-wrap gap-2">
                {types.map((t, i) => (
                  <span key={t} className="relative">
                    <input id={id(`ty-${i}`)} className="chip-input" type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} data-field={i === 0 ? "type" : undefined} />
                    <label htmlFor={id(`ty-${i}`)} className="chip">{t}</label>
                  </span>
                ))}
              </div>
              {err("type")}
            </fieldset>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="field">
                <label htmlFor={id("date")}>Gewenste datum <span className="font-normal text-ink/55">(optioneel)</span></label>
                <input id={id("date")} type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
              <div className="field">
                <label htmlFor={id("size")}>Aantal gasten <span className="font-normal text-ink/55">(optioneel)</span></label>
                <select id={id("size")} value={size} onChange={(e) => setSize(e.target.value)}>
                  <option value="">Kies een indicatie…</option>
                  {sizes.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor={id("name")}>Naam <span className="font-normal text-ink/55">(verplicht)</span></label>
                <input id={id("name")} data-field="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? id("name-err") : undefined} />
                {err("name")}
              </div>
              <div className="field">
                <label htmlFor={id("email")}>E-mail <span className="font-normal text-ink/55">(verplicht)</span></label>
                <input id={id("email")} data-field="email" type="email" inputMode="email" autoComplete="email" spellCheck={false} value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? id("email-err") : undefined} />
                {err("email")}
              </div>
            </div>
            <div className="field">
              <label htmlFor={id("msg")}>Je idee <span className="font-normal text-ink/55">(verplicht)</span></label>
              <textarea id={id("msg")} data-field="message" value={message} onChange={(e) => setMessage(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) form.current?.requestSubmit(); }} placeholder="Bijvoorbeeld: een jubileum voor ons team, in het najaar, ergens aan het water." aria-invalid={!!errors.message} aria-describedby={errors.message ? id("message-err") : undefined} />
              {err("message")}
            </div>
            <p id={id("privacy")} className="small max-w-[62ch] text-ink/65">Deze demo verstuurt en bewaart niets. De knop opent je eigen e-mailprogramma met je bericht als concept aan {site.email}. Jij beslist of je het verstuurt.</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <button type="submit" className="btn btn-primary">Open als e-mail</button>
              <a className="tlink whitespace-nowrap" href={site.phoneHref}>Of bel {site.phone} <Arrow /></a>
            </div>
            <p role="status" aria-live="polite" className="min-h-[1.5em] font-medium">
              {opened ? `Je e-mailprogramma is geopend met je bericht als concept. Er is niets via deze website verstuurd. Opende er niets? Mail dan naar ${site.email}.` : ""}
            </p>
          </form>
        </div>

        <aside aria-label="Samenvatting van je aanvraag" className="lg:pt-2">
          <div className="mist sticky top-24 rounded-[var(--radius)] p-7">
            <p className="eyebrow">Jouw aanvraag</p>
            <p className="h3 mt-3">{type || "Jouw event"}{first ? <> voor {first}</> : null}</p>
            <p className="small mt-1 text-ink/65">{date ? nlDate(date) : "Datum nog open"} · {size ? size.toLowerCase() : "aantal gasten nog open"}</p>
            <h3 className="small mt-7 font-semibold">Wat er daarna gebeurt</h3>
            <ul className="mt-3 space-y-4">
              {[
                ["Inspiratie", `Kennismaking${first ? ` met ${first}` : ""}: doelen, gasten, wensen en budget.`],
                ["Creatie", `Een concept op maat voor ${type ? type.toLowerCase() : "je event"}, met moodboard en offerte.`],
                ["Organisatie", `Regie, leveranciers en uitvoering${date ? ` op ${nlDate(date)}` : ""}, tot en met de dag erna.`],
              ].map(([t, d]) => (
                <li key={t} className="border-l-2 border-lilac pl-4">
                  <p className="font-semibold">{t}</p>
                  <p className="small mt-0.5 text-ink/70">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
