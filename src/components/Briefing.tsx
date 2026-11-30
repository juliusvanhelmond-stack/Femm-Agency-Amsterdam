import { useEffect, useId, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { site } from "../content/site";

const types = ["Publieksevenement", "Bedrijfsevenement", "Bruiloft", "Privé-evenement", "Marketing en communicatie"];
const scales = ["Tot 50 gasten", "50 tot 150 gasten", "150 tot 500 gasten", "Meer dan 500 gasten", "Weet ik nog niet"];

type Errors = Partial<Record<"type" | "name" | "email" | "message", string>>;

function formatDate(v: string) {
  if (!v) return "";
  const d = new Date(v + "T12:00:00");
  return d.toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

/**
 * The live thing: an event briefing that writes the first page of your draaiboek (run sheet) as you fill it in.
 * Nothing is sent from this site. "Open in je e-mail" builds a mailto: with the briefing; the visitor sends it.
 */
const fromBoard: Record<string, string> = {
  Bruiloft: "Bruiloft",
  Zakelijk: "Bedrijfsevenement",
  Publiek: "Publieksevenement",
  Privé: "Privé-evenement",
  Marketing: "Marketing en communicatie",
};

export function Briefing({ compact = false, title }: { compact?: boolean; title?: string }) {
  const [params] = useSearchParams();
  const uid = useId();
  const form = useRef<HTMLFormElement>(null);
  const [type, setType] = useState("");
  // A choice made on the moodboard ("Dit wil ik") arrives as ?type=…
  const preset = params.get("type");
  useEffect(() => {
    if (preset && fromBoard[preset]) setType(fromBoard[preset]);
  }, [preset]);
  const [date, setDate] = useState("");
  const [scale, setScale] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "opened">("idle");

  const first = name.trim().split(" ")[0];
  const subject = `Eventbriefing: ${type || "evenement"}${name.trim() ? ` – ${name.trim()}` : ""}`;
  const body = [
    `Type event: ${type || "-"}`,
    `Gewenste datum: ${date ? formatDate(date) : "nog open"}`,
    `Omvang: ${scale || "nog open"}`,
    `Naam: ${name.trim() || "-"}`,
    `E-mail: ${email.trim() || "-"}`,
    "",
    message.trim(),
  ].join("\n");
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const validate = (): Errors => {
    const e: Errors = {};
    if (!type) e.type = "Kies het soort event, dan weten we waar we beginnen.";
    if (!name.trim()) e.name = "Vul je naam in.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) e.email = "Vul een geldig e-mailadres in, bijvoorbeeld naam@bedrijf.nl.";
    if (message.trim().length < 10) e.message = "Vertel in een paar woorden wat je in gedachten hebt.";
    return e;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const firstBad = Object.keys(e)[0];
    if (firstBad) {
      const el = form.current?.querySelector<HTMLElement>(`[data-field="${firstBad}"]`);
      el?.focus();
      setStatus("idle");
      return;
    }
    window.location.href = mailto;
    setStatus("opened");
  };

  const id = (n: string) => `${uid}-${n}`;
  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={id(`${k}-err`)} className="field-error t-small" role="alert">
        {errors[k]}
      </p>
    ) : null;

  return (
    <div id="briefing" className={`on-light ${compact ? "pb-[var(--section)] pt-16" : "section"} scroll-mt-24`}>
      <div className="wrap grid12 gap-y-14">
        <div className="col-span-12 lg:col-span-7">
          {title ? (
            <h3 className="t-head max-w-[14ch] text-[clamp(30px,3.4vw,52px)]">{title}</h3>
          ) : (
            <>
              <p className="t-caps mb-5">Let’s meet</p>
              <h2 className="t-head max-w-[14ch]">Begin je <em>draaiboek.</em></h2>
            </>
          )}
          <p className="t-body mt-5 max-w-[52ch]">
            Vul in wat je al weet. Rechts zie je de eerste pagina van je draaiboek ontstaan. Een budget hoeft nog niet:
            dat bespreken we in de kennismaking.
          </p>

          <form ref={form} noValidate onSubmit={submit} className="mt-10 space-y-8" aria-describedby={id("privacy")}>
            <fieldset aria-describedby={errors.type ? id("type-err") : undefined}>
              <legend className="t-ui mb-3 font-semibold">Wat voor event? <span className="font-normal">(verplicht)</span></legend>
              <div className="flex flex-wrap gap-2">
                {types.map((t, i) => (
                  <span key={t} className="relative">
                    <input
                      id={id(`type-${i}`)}
                      className="chip-input"
                      type="radio"
                      name="type"
                      value={t}
                      checked={type === t}
                      onChange={() => setType(t)}
                      data-field={i === 0 ? "type" : undefined}
                    />
                    <label htmlFor={id(`type-${i}`)} className="chip t-ui">{t}</label>
                  </span>
                ))}
              </div>
              {err("type")}
            </fieldset>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="field">
                <label htmlFor={id("date")} className="t-ui font-semibold">Gewenste datum <span className="font-normal">(optioneel)</span></label>
                <input id={id("date")} type="date" name="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
              <div className="field">
                <label htmlFor={id("scale")} className="t-ui font-semibold">Omvang <span className="font-normal">(optioneel)</span></label>
                <select id={id("scale")} name="scale" value={scale} onChange={(e) => setScale(e.target.value)}>
                  <option value="">Kies een indicatie…</option>
                  {scales.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor={id("name")} className="t-ui font-semibold">Naam <span className="font-normal">(verplicht)</span></label>
                <input
                  id={id("name")} data-field="name" name="name" autoComplete="name" value={name}
                  onChange={(e) => setName(e.target.value)} placeholder="Voornaam Achternaam…"
                  aria-invalid={!!errors.name} aria-describedby={errors.name ? id("name-err") : undefined}
                />
                {err("name")}
              </div>
              <div className="field">
                <label htmlFor={id("email")} className="t-ui font-semibold">E-mail <span className="font-normal">(verplicht)</span></label>
                <input
                  id={id("email")} data-field="email" name="email" type="email" inputMode="email" autoComplete="email"
                  spellCheck={false} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="naam@bedrijf.nl…"
                  aria-invalid={!!errors.email} aria-describedby={errors.email ? id("email-err") : undefined}
                />
                {err("email")}
              </div>
            </div>

            <div className="field">
              <label htmlFor={id("message")} className="t-ui font-semibold">Je idee <span className="font-normal">(verplicht)</span></label>
              <textarea
                id={id("message")} data-field="message" name="message" value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) form.current?.requestSubmit(); }}
                placeholder="Een jubileum voor ons team, in het najaar, ergens aan het water…"
                aria-invalid={!!errors.message} aria-describedby={errors.message ? id("message-err") : undefined}
              />
              {err("message")}
            </div>

            <p id={id("privacy")} className="t-small max-w-[60ch] text-[#3a335a]">
              Privacy: deze demo verstuurt en bewaart niets. De knop opent je eigen e-mailprogramma met je briefing als
              concept, gericht aan {site.email}. Jij beslist of je hem verstuurt.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" className="btn btn-ink">
                Open als e-mail <span className="btn-arrow" aria-hidden>→</span>
              </button>
              <a className="t-ui link-under" href={site.phoneHref}>of bel {site.phone}</a>
            </div>
            <p role="status" aria-live="polite" className="t-ui min-h-[1.5em]">
              {status === "opened"
                ? "Je e-mailprogramma is geopend met je briefing. Er is niets via deze website verstuurd. Opende er niets? Mail dan naar " + site.email + "."
                : ""}
            </p>
          </form>
        </div>

        {/* The draaiboek page */}
        <aside aria-label="Voorbeeld van je draaiboek" className="col-span-12 lg:col-span-5">
          <div className="sticky top-28 bg-midnight p-7 text-ivory md:p-10">
            <p className="t-small text-lilac">Draaiboek · FEMM Agency</p>
            <p className="mt-6 font-display text-[clamp(30px,3vw,44px)] font-normal leading-[1.02] tracking-[-0.01em]">
              {type || "Jouw event"}
              {first ? <> voor {first}</> : null}
            </p>
            <p className="t-ui mt-3 text-spot">{date ? formatDate(date) : "Datum nog open"} · {scale || "omvang nog open"}</p>
            <ol className="mt-10 space-y-7">
              <li>
                <p className="t-ui font-semibold">Inspiratie</p>
                <p className="t-body mt-1 text-lilac">
                  Kennismaking{first ? ` met ${first}` : ""}: doelen, gasten, wensen en budget.
                </p>
              </li>
              <li>
                <p className="t-ui font-semibold">Creatie</p>
                <p className="t-body mt-1 text-lilac">
                  Maatwerkconcept voor {type ? type.toLowerCase() : "je event"}, met moodboard en offerte.
                </p>
              </li>
              <li>
                <p className="t-ui font-semibold">Organisatie</p>
                <p className="t-body mt-1 text-lilac">
                  Regie, leveranciers en uitvoering{date ? ` op ${formatDate(date)}` : ""}.
                </p>
              </li>
              <li>
                <p className="t-ui font-semibold"><span lang="en">The day after</span></p>
                <p className="t-body mt-1 text-lilac">Nazorg en afronding.</p>
              </li>
            </ol>
            {message.trim() ? (
              <p className="t-body mt-10 bg-night p-5 italic text-ivory">“{message.trim().slice(0, 220)}{message.trim().length > 220 ? "…" : ""}”</p>
            ) : null}
          </div>
        </aside>
      </div>
    </div>
  );
}
