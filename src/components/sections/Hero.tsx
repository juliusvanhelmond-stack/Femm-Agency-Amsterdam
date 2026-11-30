import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Arrow } from "../Reveal";
import { Img, src } from "../Img";
import { usePreferStill } from "../../lib/hooks";
import { site } from "../../content/site";

/** One sfeerbeeld per kind of event FEMM organises; the label links to that expertise page. */
const slides = [
  { id: "stage-yellow", label: "Publieksevenementen", slug: "publieksevenementen" },
  { id: "conference-audience", label: "Bedrijfsevenementen", slug: "bedrijfsevenementen" },
  { id: "wedding-tables-lights", label: "Bruiloften", slug: "bruiloften" },
  { id: "dinner-candles", label: "Privé-evenementen", slug: "prive-evenementen" },
  { id: "crowd-hearts", label: "Marketing en communicatie", slug: "marketing" },
];
const HOLD = 3400; // ms per picture
const INTRO = 1.5; // s, spotlight opening

/**
 * Opening scene, "lights up": the page opens dark, a follow spot sweeps over the stage and opens to full
 * light while the headline lands letter by letter. Then the picture cuts through the five kinds of events
 * FEMM makes, each with its own label and a progress rail you can click. The cycle can be paused; with
 * reduced motion or data saver it is one still picture and nothing moves. All pictures are licensed
 * sfeerbeelden, not FEMM projects, and the caption says so.
 */
export function Hero() {
  const reduced = useReducedMotion();
  const still = usePreferStill();
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [lit, setLit] = useState(false);

  // scroll: the scene steps back into a framed picture
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const inset = useTransform(scrollYProgress, [0, 0.85], [0, 6]);
  const radius = useTransform(scrollYProgress, [0, 0.85], [0, 28]);
  const clip = useTransform([inset, radius], ([a, r]) => `inset(${a}% ${a}% ${a}% ${a}% round ${r}px)`);
  const textY = useTransform(scrollYProgress, [0, 0.8], [0, -90]);
  const textO = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  // follow spot: a soft circle of light that travels and then opens up to the whole stage
  const sx = useMotionValue(22), sy = useMotionValue(38), sr = useMotionValue(0);
  const mask = useMotionTemplate`radial-gradient(circle at ${sx}% ${sy}%, transparent ${sr}vmax, rgb(10 0 38 / 0.97) calc(${sr}vmax + 14vmax))`;

  useEffect(() => {
    if (reduced) { setLit(true); return; }
    const opts = { duration: INTRO, ease: [0.65, 0, 0.35, 1] as const };
    animate(sx, [22, 62, 50], opts);
    animate(sy, [38, 30, 45], opts);
    const c = animate(sr, [0, 9, 14, 160], { ...opts, times: [0, 0.35, 0.6, 1] });
    c.then(() => setLit(true));
    return () => c.stop();
  }, [reduced, sx, sy, sr]);

  useEffect(() => setPlaying(!still), [still]);

  const go = (n: number) => {
    setPrev(i);
    setI((n + slides.length) % slides.length);
  };

  useEffect(() => {
    if (!playing || !lit) return;
    const t = window.setTimeout(() => go(i + 1), HOLD);
    return () => window.clearTimeout(t);
  });

  // warm the next picture so a cut never shows an empty frame
  useEffect(() => {
    const img = new Image();
    img.src = src(slides[(i + 1) % slides.length].id, 1920);
  }, [i]);

  const word = (w: string, start: number, cls = "") => (
    <span className={`inline-block overflow-hidden pb-[0.08em] align-bottom ${cls}`}>
      {[...w].map((ch, k) => (
        <motion.span
          key={k}
          className="inline-block"
          initial={reduced ? false : { y: "105%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 0.8, delay: start + k * 0.03, ease: [0.22, 1, 0.36, 1] }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );

  const s = slides[i];

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink">
      <motion.div className="absolute inset-0 overflow-hidden" style={reduced ? undefined : { clipPath: clip }}>
        {prev !== null && prev !== i && (
          <div key={`p${prev}`} className="absolute inset-0">
            <Img id={slides[prev].id} alt="" priority className="absolute inset-0" imgClassName="cover scale-100" />
          </div>
        )}
        <motion.div
          key={i}
          className="absolute inset-0"
          initial={prev === null || reduced ? false : { clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
        >
          <motion.div
            className="absolute inset-0"
            initial={reduced ? false : { scale: 1.14 }}
            animate={{ scale: 1 }}
            transition={{ duration: (HOLD + 900) / 1000 + (prev === null ? INTRO : 0), ease: "linear" }}
          >
            <Img id={s.id} priority className="absolute inset-0" />
          </motion.div>
        </motion.div>
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_0_38/0.6)_0%,rgb(10_0_38/0.12)_38%,rgb(10_0_38/0.9)_100%)]" />
        <div aria-hidden className="grain absolute inset-0" />
        {!reduced && !lit && <motion.div aria-hidden className="absolute inset-0" style={{ background: mask }} />}
      </motion.div>

      <motion.div className="wrap relative flex h-full flex-col justify-end pb-8 pt-32 md:pb-10" style={reduced ? undefined : { y: textY, opacity: textO }}>
        <motion.p className="label hidden text-gold sm:block" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.6 }}>
          {site.descriptor}
        </motion.p>
        <h1 id="hero-title" className="h-xl max-w-[12ch] sm:mt-5">
          <span className="sr-only">Events die je voelt.</span>
          <span aria-hidden className="block">
            {word("Events", 0.35)} {word("die", 0.53)} {word("je", 0.62)}
          </span>
          <span aria-hidden className="block">{word("voelt.", 0.8, "text-gold")}</span>
        </h1>

        <motion.div
          className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduced ? 0 : 1.05, duration: 0.7 }}
        >
          <p className="lead max-w-[36ch] text-ivory/90">Van eerste idee tot the day after. Festivals, bedrijfsevents, bruiloften en privéfeesten, tot in detail verzorgd.</p>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/werk" className="btn btn-gold">Ontdek ons werk <Arrow /></Link>
            <Link to="/contact" className="btn btn-line text-ivory">Let’s meet</Link>
          </div>
        </motion.div>

        {/* what you see now: one of FEMM's five kinds of events */}
        <motion.div
          className="mt-10 border-t border-ivory/20 pt-5"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: reduced ? 0 : 1.3, duration: 0.6 }}
        >
          <div className="flex items-center gap-4">
            <span className="label tabular-nums text-lilac">{String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
            <Link to={`/expertise/${s.slug}`} className="ulink min-w-0 truncate text-[15px] font-semibold [font-stretch:112%]" aria-live="polite">
              {s.label} →
            </Link>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="ml-auto grid h-11 w-11 shrink-0 place-items-center rounded-full ring-1 ring-ivory/40 transition-colors hover:bg-ivory hover:text-ink"
              aria-label={playing ? "Pauzeer de beeldwissel" : "Speel de beeldwissel af"}
              aria-pressed={!playing}
            >
              {playing ? (
                <svg viewBox="0 0 18 18" className="h-4 w-4" aria-hidden><path d="M6 4v10M12 4v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
              ) : (
                <svg viewBox="0 0 18 18" className="h-4 w-4" aria-hidden><path d="M6 4l8 5-8 5z" fill="currentColor" /></svg>
              )}
            </button>
          </div>
          <div className="mt-4 grid grid-cols-5 gap-2" role="group" aria-label="Kies een soort evenement">
            {slides.map((sl, k) => (
              <button key={sl.id} type="button" onClick={() => go(k)} className="group py-2" aria-label={`Toon ${sl.label}`} aria-current={k === i}>
                <span className="block h-[2px] overflow-hidden bg-ivory/25 transition-colors group-hover:bg-ivory/50">
                  <span
                    key={k === i ? `${i}-${playing}-${lit}` : k}
                    className="block h-full origin-left bg-gold"
                    style={{
                      transform: k < i ? "scaleX(1)" : "scaleX(0)",
                      ...(k === i ? (playing && lit ? { animation: `hero-rail ${HOLD}ms linear forwards` } : { transform: "scaleX(1)" }) : {}),
                    }}
                  />
                </span>
                <span className="mt-2 hidden truncate text-left text-[12px] text-ivory/60 transition-colors group-hover:text-ivory group-aria-[current=true]:text-ivory lg:block">{sl.label}</span>
              </button>
            ))}
          </div>
          <p className="mt-3 text-[12px] text-lilac/70">Sfeerbeelden onder licentie, geen FEMM-projecten.</p>
        </motion.div>
      </motion.div>
    </section>
  );
}
