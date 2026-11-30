import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ChapterSection, TimeStamp } from "./DayClock";
import { Scribble } from "./Scribble";
import { Reveal } from "../Reveal";
import { Spotlight } from "../HomeSections";
import { Briefing } from "../Briefing";
import { chapters, mapPins, runSheet } from "../../content/day";
import { cases, caseBySlug } from "../../content/cases";
import { reviews } from "../../content/reviews";
import { shownNames } from "../../content/site";

const cOpbouw = chapters[3];
const cDeuren = chapters[4];
const cSpeech = chapters[5];
const cGasten = chapters[6];
const cAfter = chapters[7];

/* ───────────── 17:00 Opbouw ─────────────
   The run sheet ticks itself off as you scroll, then the lights go on. */
function Tick({ label, i }: { label: string; i: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setDone(true), { rootMargin: "0px 0px -35% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <li ref={ref} className="flex items-center gap-5 py-3">
      <span aria-hidden className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-midnight/10">
        <svg viewBox="0 0 24 24" className="h-6 w-6">
          <path
            d="M4 12.5 L10 18 L20 6"
            fill="none"
            stroke="var(--c-midnight)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray="1"
            style={{ strokeDashoffset: done ? 0 : 1, transition: `stroke-dashoffset 500ms ease ${i * 40}ms` }}
          />
        </svg>
      </span>
      <span className={`font-display text-[clamp(22px,2.2vw,34px)] font-light transition-opacity duration-500 ${done ? "opacity-100" : "opacity-45"}`}>
        {label}
      </span>
      <span className="sr-only">{done ? "(geregeld)" : ""}</span>
    </li>
  );
}

export function Opbouw() {
  return (
    <ChapterSection chapter={cOpbouw} labelledBy="opbouw-title" className="bg-mauve text-midnight">
      <div className="wrap grid12 gap-y-12 py-[var(--section)]">
        <div className="col-span-12 md:col-span-5">
          <div style={{ ["--stamp" as string]: "var(--c-ivory)" }}>
            <TimeStamp chapter={cOpbouw} />
          </div>
          <Reveal>
            <h2 id="opbouw-title" className="t-head mt-8">
              Hebben we een deal? <em>Dan mag jij loslaten.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="t-body mt-6 max-w-[42ch]">
              Vanaf hier doen wij ons ding: regie, leveranciers en uitvoering. “Nee” is geen optie, we denken in
              oplossingen. Jij krijgt rust en overzicht, wij houden het draaiboek vast.
            </p>
          </Reveal>
        </div>
        <ol className="col-span-12 md:col-span-6 md:col-start-7" aria-label="Wat FEMM voor je regelt">
          {runSheet.map((r, i) => <Tick key={r} label={r} i={i} />)}
        </ol>
      </div>
      <Spotlight />
    </ChapterSection>
  );
}

/* ───────────── 20:00 Deuren open ─────────────
   An illustrated map of Amsterdam with the venues from the reviews. */
function AmsterdamMap({ active, onPick }: { active: string; onPick: (slug: string) => void }) {
  const rings = [
    { rx: 95, ry: 95 },
    { rx: 150, ry: 140 },
    { rx: 200, ry: 185 },
    { rx: 250, ry: 228 },
  ];
  const cx = 470;
  const cy = 135;
  return (
    <div className="relative">
    <svg viewBox="0 0 1000 720" className="block h-auto w-full" role="img" aria-labelledby="map-t map-d">
      <title id="map-t">Getekende kaart van Amsterdam</title>
      <desc id="map-d">Illustratie, niet op schaal, met de locaties uit reviews: Olofs Kapel, Het Scheepvaartmuseum, De Singelkerk, Amstel Boat House en De Vergulden Eenhoorn.</desc>
      {/* Het IJ */}
      <path d="M0 0 H1000 V150 C 930 168, 860 128, 780 150 C 720 166, 680 132, 600 132 C 520 132, 470 118, 400 124 C 300 134, 200 112, 100 128 C 60 134, 30 126, 0 130 Z" fill="rgb(var(--rgb-lilac) / 0.14)" />
      {/* Oosterdok */}
      <path d="M640 136 C 700 170, 760 176, 820 160" fill="none" stroke="rgb(var(--rgb-lilac) / 0.35)" strokeWidth="14" strokeLinecap="round" />
      {/* grachtengordel */}
      {rings.map((r) => (
        <path key={r.rx} d={`M ${cx - r.rx} ${cy} A ${r.rx} ${r.ry} 0 0 0 ${cx + r.rx} ${cy}`} fill="none" stroke="rgb(var(--rgb-lilac) / 0.55)" strokeWidth={r.rx === 95 ? 3 : 2} />
      ))}
      <path d={`M ${cx - 330} ${cy} A 330 300 0 0 0 ${cx + 330} ${cy}`} fill="none" stroke="rgb(var(--rgb-lilac) / 0.3)" strokeWidth="6" />
      {/* de Amstel */}
      <path d="M700 720 C 672 640, 650 570, 615 500 C 585 440, 560 400, 530 330 C 515 290, 505 260, 500 228" fill="none" stroke="rgb(var(--rgb-lilac) / 0.4)" strokeWidth="12" strokeLinecap="round" />
      {/* Centraal */}
      <rect x="430" y="118" width="96" height="16" rx="3" fill="rgb(var(--rgb-ivory) / 0.85)" />
      <text x="478" y="108" textAnchor="middle" className="map-label">Centraal</text>
      <text x="120" y="70" className="map-water">het IJ</text>
      <text x="690" y="660" className="map-water">de Amstel</text>
      <text x="140" y="330" className="map-label">grachtengordel</text>

      {mapPins.map((p) => {
        const on = p.caseSlug === active;
        return (
          <g key={p.venue} transform={`translate(${p.x} ${p.y})`}>
            <circle r={on ? 26 : 18} fill="rgb(var(--rgb-spot) / 0.22)" className="map-pulse" />
            <circle r="9" fill="var(--c-spot)" />
            <text
              x={p.side === "left" ? -18 : p.side === "below" ? 0 : 18}
              y={p.side === "below" ? 40 : 6}
              textAnchor={p.side === "left" ? "end" : p.side === "below" ? "middle" : "start"}
              className={on ? "map-pin map-pin-on" : "map-pin"}
            >
              {p.venue}
            </text>
          </g>
        );
      })}
    </svg>
    {mapPins.map((p) => (
      <button
        key={p.venue}
        type="button"
        onClick={() => onPick(p.caseSlug)}
        aria-label={`${p.venue}: bekijk dit verhaal`}
        aria-pressed={p.caseSlug === active}
        className="map-hit absolute h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ left: `${p.x / 10}%`, top: `${(p.y / 720) * 100}%` }}
      />
    ))}
    </div>
  );
}

export function DeurenOpen({ standalone = false }: { standalone?: boolean }) {
  const [active, setActive] = useState(mapPins[0].caseSlug);
  const c = caseBySlug(active)!;
  const elsewhere = cases.filter((x) => !mapPins.some((p) => p.caseSlug === x.slug));
  const body = (
    <div className="wrap">
      <div className="grid12 gap-y-6">
        <div className="col-span-12 md:col-span-6">
          {standalone ? null : <TimeStamp chapter={cDeuren} light />}
          <h2 id="deuren-title" className="t-head mt-8 max-w-[14ch]">
            Waar we de deuren <em>al openden.</em>
          </h2>
        </div>
        <p className="t-body col-span-12 max-w-[46ch] text-ivory md:col-span-5 md:col-start-8 md:self-end">
          Locaties uit de reviews van bruidsparen en opdrachtgevers. Tik op een plek voor het verhaal.
        </p>
      </div>

      <div className="grid12 mt-12 items-start gap-y-10">
        <div className="col-span-12 lg:col-span-8">
          <AmsterdamMap active={active} onPick={setActive} />
          <p className="t-small mt-2 text-lilac">Illustratie, niet op schaal.</p>
        </div>
        <div className="col-span-12 lg:col-span-4" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.article
              key={c.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="ticket relative bg-ivory p-7 text-ink"
            >
              <p className="t-caps text-violet">{c.categoryLabel} · {c.role}</p>
              <h3 className="mt-4 font-display text-[clamp(26px,2.2vw,34px)] font-light leading-tight">{c.title}</h3>
              <p className="t-small mt-1">{c.client}{c.scale ? ` · ${c.scale}` : ""}</p>
              <blockquote lang={c.quote.lang ?? "nl"} className="t-grace mt-6 text-[clamp(22px,1.8vw,28px)] leading-snug">
                “{c.quote.text}”
              </blockquote>
              <Link to={`/werk/${c.slug}`} className="btn btn-ink mt-8">
                Lees het verhaal <span className="btn-arrow" aria-hidden>→</span>
              </Link>
            </motion.article>
          </AnimatePresence>
          <p className="t-caps mt-10 text-lilac">En verder in de stad</p>
          <ul className="mt-3 space-y-1">
            {elsewhere.map((x) => (
              <li key={x.slug}>
                <Link to={`/werk/${x.slug}`} className="group flex items-baseline justify-between gap-4 py-2">
                  <span className="font-display text-[20px] font-light group-hover:text-spot">{x.title}</span>
                  <span className="t-small shrink-0 text-lilac">{x.categoryLabel}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
  if (standalone) return <section aria-labelledby="deuren-title" className="section bg-night">{body}</section>;
  return (
    <ChapterSection chapter={cDeuren} labelledBy="deuren-title" className="section bg-night">
      {body}
    </ChapterSection>
  );
}

/* ───────────── 23:00 Speeches ───────────── */
const speeches: { text: string; by: string; role: string; lang?: "en" }[] = [
  { text: "Wij hebben nooit een ‘dat kan niet’ gehoord.", by: "Janneke & Boudewijn", role: "Bruidspaar" },
  ...reviews.map((r) => ({ text: r.text, by: r.by, role: r.role, lang: r.lang })),
];

export function Speeches() {
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();
  const s = speeches[i];
  const go = (d: number) => setI((x) => (x + d + speeches.length) % speeches.length);
  return (
    <ChapterSection chapter={cSpeech} labelledBy="speech-title" className="section bg-midnight">
      <div className="wrap">
        <TimeStamp chapter={cSpeech} light />
        <h2 id="speech-title" className="sr-only">Wat opdrachtgevers, leveranciers en bruidsparen zeggen</h2>
        <div className="mt-12 min-h-[340px] md:min-h-[300px]" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: reduced ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
            >
              <blockquote lang={s.lang ?? "nl"}>
                <p className="t-grace max-w-[26ch] text-[clamp(32px,4.4vw,68px)] leading-[1.08] text-ivory">“{s.text}”</p>
              </blockquote>
              <figcaption className="t-caps mt-8 text-spot">
                {s.by}{s.role ? <span className="text-lilac"> · {s.role}</span> : null}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-10 flex items-center gap-3">
          <button type="button" className="btn btn-quiet h-12 w-12 justify-center px-0" onClick={() => go(-1)} aria-label="Vorige speech">
            <ArrowLeft aria-hidden />
          </button>
          <button type="button" className="btn btn-spot" onClick={() => go(1)}>
            Volgende speech <ArrowRight aria-hidden />
          </button>
          <span className="t-small ml-3 tabular-nums text-lilac">{i + 1} / {speeches.length}</span>
        </div>
        <p className="t-small mt-10 text-lilac">Letterlijke fragmenten uit reviews op femmagency.nl.</p>
      </div>
    </ChapterSection>
  );
}

/* ───────────── 01:00 De gastenlijst ───────────── */
export function Gastenlijst() {
  return (
    <ChapterSection chapter={cGasten} labelledBy="gasten-title" className="section bg-[#06001a]">
      <div className="wrap grid12 gap-y-12">
        <div className="col-span-12 md:col-span-4">
          <TimeStamp chapter={cGasten} light />
          <h2 id="gasten-title" className="t-head mt-8 max-w-[12ch] text-ivory">
            Op de <em>gastenlijst.</em>
          </h2>
          <p className="t-body mt-6 max-w-[36ch] text-ivory">
            Partners, locaties en events die FEMM op haar eigen site laat zien. Van festival tot concertzaal.
          </p>
        </div>
        <div className="col-span-12 md:col-span-7 md:col-start-6">
          <div className="guestlist relative rotate-[-1.2deg] bg-ivory px-6 py-8 text-ink md:px-12 md:py-12">
            <p className="t-ornament flex items-baseline justify-between gap-4 text-[clamp(18px,1.6vw,24px)]">
              <span>Gastenlijst</span>
              <span className="t-small normal-case tracking-normal">FEMM Agency</span>
            </p>
            <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
              {shownNames.map((n, i) => (
                <Reveal as="li" key={n.name} delay={(i % 10) * 0.03} className="flex items-center gap-3 py-2.5">
                  <span aria-hidden className="text-violet">✓</span>
                  {n.logo ? (
                    <span className="flex items-center gap-3">
                      <span className="grid h-9 w-14 shrink-0 place-items-center overflow-hidden rounded-[6px] p-1" style={{ background: n.bg }}>
                        <img src={n.logo} alt="" loading="lazy" className="max-h-full w-auto max-w-full object-contain" />
                      </span>
                      <span className="t-ornament text-[15px]">{n.name}</span>
                    </span>
                  ) : (
                    <span className="t-ornament text-[15px]">{n.name}</span>
                  )}
                </Reveal>
              ))}
            </ul>
            <p className="t-small mt-8 text-[#4a4366]">
              Zoals getoond op femmagency.nl. De rol verschilt per naam (locatie, opdrachtgever, partner of productie)
              en is hier niet ingevuld.
            </p>
          </div>
        </div>
      </div>
    </ChapterSection>
  );
}

/* ───────────── De dag erna ───────────── */
export function DayAfter() {
  return (
    <ChapterSection chapter={cAfter} labelledBy="after-title" className="on-light pt-[var(--section)]">
      <div className="wrap grid12 gap-y-6">
        <div className="col-span-12 md:col-span-7">
          <TimeStamp chapter={cAfter} />
          <h2 id="after-title" className="t-head mt-8">
            <span className="relative inline-block">
              <em>The day after.</em>
              <Scribble kind="circle" className="absolute -inset-x-[6%] -inset-y-[28%] h-[156%] w-[112%]" color="var(--c-violet)" width={2.5} />
            </span>{" "}
            Het feest is voorbij, de verhalen blijven.
          </h2>
        </div>
        <p className="t-statement col-span-12 max-w-[34ch] md:col-span-4 md:col-start-9 md:self-end">
          Wij ronden af met de leveranciers. Jij vertelt ons je volgende idee.
        </p>
      </div>
      <Briefing compact title="Vertel ons je idee." />
    </ChapterSection>
  );
}
