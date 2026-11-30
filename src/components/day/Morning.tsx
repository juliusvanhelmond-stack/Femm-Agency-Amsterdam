import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { ChapterSection, TimeStamp } from "./DayClock";
import { Note, Polaroid } from "./Paper";
import { Scribble } from "./Scribble";
import { Reveal } from "../Reveal";
import { boards, chapters } from "../../content/day";
import { usePreferStill, useMediaQuery } from "../../lib/hooks";

const [cIdee, cKennis, cMood] = chapters;

/* ───────────── 10:00 Het idee ─────────────
   A board with the first pictures pinned to it, one of them moving. */
export function MorningHero() {
  const reduced = useReducedMotion();
  const phone = useMediaQuery("(max-width: 767px)");
  const still = usePreferStill() || phone;
  const video = useRef<HTMLVideoElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => setPlaying(!still), [still]);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (playing) v.play().catch(() => setPlaying(false));
    else v.pause();
  }, [playing]);

  // The prints drift apart a little as you scroll, as if the board tilts away.
  useEffect(() => {
    const el = board.current;
    if (!el || reduced) return;
    let raf = 0;
    const on = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        el.style.setProperty("--drift", String(Math.min(1, window.scrollY / window.innerHeight)));
      });
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, [reduced]);

  const drop = (i: number) => ({
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: -40, scale: 1.08 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: reduced ? 0.2 : 0.9, delay: reduced ? 0 : 0.25 + i * 0.14, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <ChapterSection chapter={cIdee} labelledBy="hero-title" className="on-light overflow-hidden pb-24 pt-10 md:pb-32 md:pt-16">
      <div className="wrap grid12 items-center gap-y-14">
        <div className="relative z-10 col-span-12 md:col-span-6 lg:col-span-5">
          <TimeStamp chapter={cIdee} />
          <h1 id="hero-title" className="t-head mt-8 text-[clamp(44px,6vw,96px)] leading-[1.02]">
            Van eerste idee tot{" "}
            <span className="relative inline-block whitespace-nowrap">
              <em lang="en">the day after.</em>
              <Scribble kind="underline" className="absolute -bottom-[0.12em] left-0 h-[0.28em] w-full" />
            </span>
          </h1>
          <p className="t-statement mt-8 max-w-[34ch]">
            FEMM Agency is een creatief evenementenbureau in Amsterdam. Festival, personeelsfeest, bruiloft of verjaardag:
            wij bedenken het, regelen het en blijven tot de dag erna.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#day-after" className="btn btn-ink">Vertel je idee <span className="btn-arrow" aria-hidden>→</span></a>
            <a href="#kennismaking" className="btn btn-line">Loop de dag door</a>
          </div>
        </div>

        <div
          ref={board}
          className="relative col-span-12 h-[min(118vw,560px)] md:col-span-6 md:h-[640px] lg:col-span-7"
          aria-label="Moodboard met inspiratiebeelden"
          role="group"
        >
          <motion.div {...drop(0)} className="absolute left-[2%] top-[6%] w-[58%] md:left-[8%] md:w-[52%]" style={{ translate: "0 calc(var(--drift,0) * -30px)" }}>
            <Polaroid rotate={-3} note="sfeer van de avond" priority>
              <video
                ref={video}
                className="media-cover photo-print"
                muted
                loop
                playsInline
                preload={still ? "none" : "auto"}
                poster="/media/wedding-tables-lights-1024.webp"
                aria-label="Sfeermontage van inspiratiebeelden, zonder geluid"
              >
                <source src="/media/showreel.webm" type="video/webm" />
                <source src="/media/showreel.mp4" type="video/mp4" />
              </video>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="btn btn-ink absolute bottom-3 right-3 h-11 w-11 justify-center px-0"
                aria-label={playing ? "Pauzeer de sfeermontage" : "Speel de sfeermontage af"}
                aria-pressed={!playing}
              >
                {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
              </button>
            </Polaroid>
          </motion.div>
          <motion.div {...drop(1)} className="absolute right-[0%] top-[0%] w-[40%] md:w-[34%]" style={{ translate: "0 calc(var(--drift,0) * 40px)" }}>
            <Polaroid id="rings-rose-femm" note="het jawoord" rotate={5} sizes="(min-width: 768px) 260px, 40vw" />
          </motion.div>
          <motion.div {...drop(2)} className="absolute bottom-[2%] right-[4%] w-[44%] md:bottom-[4%] md:w-[38%]" style={{ translate: "0 calc(var(--drift,0) * 70px)" }}>
            <Polaroid id="crowd-hearts" note="handen in de lucht" rotate={-6} sizes="(min-width: 768px) 280px, 44vw" />
          </motion.div>
          <motion.div {...drop(3)} className="absolute bottom-[6%] left-[0%] w-[46%] md:bottom-[2%] md:left-[2%] md:w-[36%]" style={{ translate: "0 calc(var(--drift,0) * 20px)" }}>
            <Note rotate={-4} tone="lilac">Geen idee is te gek!</Note>
          </motion.div>
          <p className="t-small absolute -bottom-12 right-0 text-[#4a4366]">Inspiratiebeelden, geen FEMM-projecten.</p>
        </div>
      </div>
    </ChapterSection>
  );
}

/* ───────────── 11:00 Kennismaking ─────────────
   The first meeting, and the person behind FEMM, wearing her crew badge. */
export function Kennismaking({ standalone = false }: { standalone?: boolean }) {
  const traits = [
    { t: "rustig en professioneel", by: "bruidspaar Oliviana & Ruben" },
    { t: "altijd een stap vooruit", by: "bruidspaar Alexandra & Peter" },
    { t: "oog voor het kleinste detail", by: "Esther, Miss Elegance" },
  ];
  return (
    <Wrap standalone={standalone}>
      <div className="wrap grid12 gap-y-16">
        <div className="col-span-12 md:col-span-7">
          {standalone ? null : <TimeStamp chapter={cKennis} />}
          <Reveal>
            <h2 id="kennis-title" className="t-head mt-8 max-w-[16ch]">
              Eerst koffie. <em>Dan plannen.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="t-statement mt-8 max-w-[38ch]">
              Het begint met een persoonlijk, vrijblijvend gesprek. Wat wil je, wie zijn je gasten, wat is het budget en
              welke beleving zoek je? We luisteren écht.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="t-body mt-6 max-w-[52ch]">
              Aan tafel zit Mirjam, het gezicht van FEMM, met ruim vijftien jaar ervaring in evenementen. Per opdracht
              stelt ze het team samen uit een netwerk van specialisten. Jij houdt één aanspreekpunt.
            </p>
          </Reveal>

          <ul className="mt-14 flex flex-wrap gap-x-4 gap-y-6" aria-label="Zo beschrijven klanten Mirjam in reviews">
            {traits.map((x, i) => (
              <Reveal as="li" key={x.t} delay={0.1 + i * 0.08}>
                <span className="relative inline-block">
                  <span className="t-grace text-[clamp(24px,2.4vw,36px)]">“{x.t}”</span>
                  <Scribble kind="underline" className="absolute -bottom-1 left-0 h-[10px] w-full" color="var(--c-violet)" width={2} />
                </span>
                <span className="t-small mt-2 block text-[#4a4366]">{x.by}</span>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* crew badge on a lanyard */}
        <div className="col-span-12 flex justify-center md:col-span-4 md:col-start-9">
          <Reveal y={-30} className="badge-swing relative w-[min(78vw,300px)]">
            <svg aria-hidden viewBox="0 0 300 120" className="mx-auto block h-[120px] w-[220px]">
              <path d="M40 0 C 60 70, 120 108, 138 118 M260 0 C 240 70, 180 108, 162 118" fill="none" stroke="var(--c-violet)" strokeWidth="10" strokeLinecap="round" />
            </svg>
            <div className="relative -mt-2 rounded-[22px] bg-midnight px-7 pb-8 pt-10 text-ivory">
              <span aria-hidden className="absolute left-1/2 top-3 h-2 w-12 -translate-x-1/2 rounded-full bg-ivory/80" />
              <img src="/media/femm-logo.webp" alt="FEMM Agency" width={348} height={109} className="h-auto w-[150px]" />
              <p className="t-caps mt-8 text-spot">Crew</p>
              <p className="mt-2 font-display text-[44px] font-light leading-none">Mirjam</p>
              <p className="t-grace mt-2 text-[20px] text-lilac">organisatie & regie</p>
              <dl className="t-small mt-8 grid grid-cols-2 gap-4 text-ivory">
                <div><dt className="text-lilac">Basis</dt><dd>Amsterdam</dd></div>
                <div><dt className="text-lilac">Ervaring</dt><dd>15+ jaar</dd></div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </Wrap>
  );
}

function Wrap({ standalone, children }: { standalone: boolean; children: ReactNode }) {
  if (standalone) return <section aria-labelledby="kennis-title" className="on-light section">{children}</section>;
  return (
    <ChapterSection chapter={cKennis} labelledBy="kennis-title" className="on-light pb-[var(--section)]">
      {children}
    </ChapterSection>
  );
}

/* ───────────── 14:00 Het moodboard ─────────────
   Choose what you celebrate and the board re-pins itself: FEMM's Creatie phase, as an interaction. */
export function Moodboard() {
  const [k, setK] = useState(0);
  const reduced = useReducedMotion();
  const b = boards[k];
  const rot = [-4, 3, -2];
  const nrot = [3, -3, 2];
  return (
    <ChapterSection chapter={cMood} labelledBy="mood-title" className="on-paper section overflow-hidden">
      <div className="wrap">
        <div className="grid12 gap-y-8">
          <div className="col-span-12 md:col-span-6">
            <TimeStamp chapter={cMood} />
            <h2 id="mood-title" className="t-head mt-8 max-w-[14ch]">
              Wat gaan we <em>vieren?</em>
            </h2>
          </div>
          <p className="t-body col-span-12 max-w-[46ch] md:col-span-5 md:col-start-8 md:self-end">
            Na het gesprek maken we een concept op maat, met moodboard en offerte. Kies wat je organiseert en zie hoe zo’n
            bord begint.
          </p>
        </div>

        <div role="radiogroup" aria-label="Soort event" className="mt-12 flex flex-wrap gap-2">
          {boards.map((x, i) => (
            <button
              key={x.key}
              type="button"
              role="radio"
              aria-checked={i === k}
              onClick={() => setK(i)}
              className={`btn ${i === k ? "btn-ink" : "btn-line"}`}
            >
              {x.key}
            </button>
          ))}
        </div>

        <div className="grid12 mt-12 items-start gap-y-12">
          <div className="relative col-span-12 h-[470px] sm:h-[560px] md:col-span-8 md:h-[570px]" aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={b.key}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0.1 : 0.35 }}
              >
                {b.pics.map((p, i) => (
                  <motion.div
                    key={p.id + i}
                    className={[
                      "absolute w-[48%] md:w-[31%]",
                      i === 0 ? "left-[1%] top-[3%]" : i === 1 ? "right-[1%] top-[10%] md:left-[34%] md:right-auto md:top-[12%]" : "bottom-[1%] left-[24%] md:bottom-auto md:left-auto md:right-[1%] md:top-[2%]",
                    ].join(" ")}
                    initial={reduced ? false : { y: -30, rotate: rot[i] * 2, opacity: 0 }}
                    animate={{ y: 0, rotate: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Polaroid id={p.id} note={p.note} rotate={rot[i]} sizes="(min-width: 768px) 300px, 52vw" />
                  </motion.div>
                ))}
                {b.notes.map((n, i) => (
                  <motion.div
                    key={n}
                    className={[
                      "absolute hidden max-w-[16rem] md:block",
                      i === 0 ? "bottom-[2%] left-[2%]" : i === 1 ? "bottom-[6%] left-[36%]" : "bottom-[3%] right-[3%]",
                    ].join(" ")}
                    initial={reduced ? false : { scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.25 + i * 0.08 }}
                  >
                    <Note rotate={nrot[i]} tone={i === 0 ? "gold" : "paper"}>{n}</Note>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="col-span-12 md:col-span-4">
            <h3 className="t-head text-[clamp(30px,3vw,46px)]">{b.title}</h3>
            <p className="t-body mt-4">{b.line}</p>
            <ul className="mt-6 space-y-2 md:hidden">
              {b.notes.map((n) => <li key={n} className="t-grace text-[20px]">— {n}</li>)}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={`/?type=${encodeURIComponent(b.key)}#day-after`} className="btn btn-ink">
                Dit wil ik <span className="btn-arrow" aria-hidden>→</span>
              </Link>
              <Link to={`/expertise/${b.service}`} className="btn btn-line">Meer over {b.key.toLowerCase()}</Link>
            </div>
            <p className="t-small mt-8 text-[#4a4366]">Beelden ter inspiratie; de teksten komen van FEMM.</p>
          </div>
        </div>
      </div>
    </ChapterSection>
  );
}
