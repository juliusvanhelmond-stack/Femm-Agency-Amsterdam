import { useEffect, useId, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { site } from "../content/site";

const types = ["Bruiloft", "Bedrijfsevenement", "Publieksevenement", "Privé-evenement", "Eventmarketing"];
const sizes = ["Tot 50 gasten", "50 tot 150 gasten", "150 tot 500 gasten", "Meer dan 500 gasten", "Weet ik nog niet"];

type Errors = Partial<Record<"type" | "name" | "email", string>>;

function formatDate(v: string) {
  if (!v) return "";
  return new Date(v + "T12:00:00").toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

/**
 * The briefing. Nothing is sent from this site: "Open als e-mail" builds a mailto: draft addressed to FEMM,
 * and the visitor decides whether to send it. A sent-confirmation may only appear once a real integration exists.
 * The sentence typed on the homepage arrives as ?idee=…
 */
export function Briefing() {
  const [params] = useSearchParams();
  const uid = useId();
  const form = useRef<HTMLFormElement>(null);
  const [type, setType] = useState("");
  const [date, setDate] = useState("");
  const [size, setSize] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [idea, setIdea] = useState(params.get("idee") ?? "");
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const p = params.get("idee");
    if (p) setIdea(p);
  }, [params]);

  const subject = `Eventbriefing: ${type || "evenement"}${name.trim() ? ` – ${name.trim()}` : ""}`;
  const body = [
    `Type event: ${type || "-"}`,
    `Gewenste datum: ${date ? formatDate(date) : "nog open"}`,
    `Aantal gasten: ${size || "nog open"}`,
    `Naam: ${name.trim() || "-"}`,
    `E-mail: ${email.trim() || "-"}`,
    "",
    "Wat ik wil dat mijn gasten bijblijft:",
    idea.trim() || "-",
  ].join("\n");
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e: Errors = {};
    if (!type) e.type = "Kies het soort event.";
    if (!name.trim()) e.name = "Vul je naam in.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) e.email = "Vul een geldig e-mailadres in, bijvoorbeeld naam@bedrijf.nl.";
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      setOpened(false);
      return;
    }
    window.location.href = mailto;
    setOpened(true);
  };

  const id = (n: string) => `${uid}-${n}`;
  const err = (k: keyof Errors) =>
    errors[k] ? <p id={id(`${k}-err`)} className="field-error t-small" role="alert">{errors[k]}</p> : null;

  return (
    <form ref={form} id="briefing" noValidate onSubmit={submit} className="scroll-mt-24 space-y-8" aria-describedby={id("privacy")}>
      <div className="field">
        <label htmlFor={id("idea")} className="t-ui font-semibold">Wat wil jij dat je gasten bijblijft? <span className="font-normal">(optioneel)</span></label>
        <textarea
          id={id("idea")} name="idea" value={idea} onChange={(e) => setIdea(e.target.value)}
          placeholder="Een productlancering waar mensen het de volgende dag nog over hebben…"
          onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) form.current?.requestSubmit(); }}
        />
      </div>

      <fieldset aria-describedby={errors.type ? id("type-err") : undefined}>
        <legend className="t-ui mb-3 font-semibold">Soort event <span className="font-normal">(verplicht)</span></legend>
        <div className="flex flex-wrap gap-2">
          {types.map((t, i) => (
            <span key={t} className="relative">
              <input id={id(`type-${i}`)} className="chip-input" type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} data-field={i === 0 ? "type" : undefined} />
              <label htmlFor={id(`type-${i}`)} className="chip t-ui">{t}</label>
            </span>
          ))}
        </div>
        {err("type")}
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="field">
          <label htmlFor={id("name")} className="t-ui font-semibold">Naam <span className="font-normal">(verplicht)</span></label>
          <input id={id("name")} data-field="name" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)}
            aria-invalid={!!errors.name} aria-describedby={errors.name ? id("name-err") : undefined} />
          {err("name")}
        </div>
        <div className="field">
          <label htmlFor={id("email")} className="t-ui font-semibold">E-mail <span className="font-normal">(verplicht)</span></label>
          <input id={id("email")} data-field="email" name="email" type="email" inputMode="email" autoComplete="email" spellCheck={false}
            value={email} onChange={(e) => setEmail(e.target.value)} placeholder="naam@bedrijf.nl…"
            aria-invalid={!!errors.email} aria-describedby={errors.email ? id("email-err") : undefined} />
          {err("email")}
        </div>
        <div className="field">
          <label htmlFor={id("date")} className="t-ui font-semibold">Gewenste datum <span className="font-normal">(optioneel)</span></label>
          <input id={id("date")} type="date" name="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor={id("size")} className="t-ui font-semibold">Aantal gasten <span className="font-normal">(optioneel)</span></label>
          <select id={id("size")} name="size" value={size} onChange={(e) => setSize(e.target.value)}>
            <option value="">Kies een indicatie…</option>
            {sizes.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <p id={id("privacy")} className="t-small max-w-[60ch] text-[#3a335a]">
        Privacy: deze demo verstuurt en bewaart niets. De knop opent je eigen e-mailprogramma met deze briefing als
        concept aan {site.email}. Jij beslist of je hem verstuurt.
      </p>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-ink">Open als e-mail <span className="btn-arrow" aria-hidden>→</span></button>
      </div>
      <p role="status" aria-live="polite" className="t-ui min-h-[1.5em]">
        {opened ? `Je e-mailprogramma is geopend met de briefing als concept. Er is niets verzonden. Opende er niets? Mail dan naar ${site.email}.` : ""}
      </p>
    </form>
  );
}
