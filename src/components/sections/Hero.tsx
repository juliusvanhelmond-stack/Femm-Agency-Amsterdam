import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Img, src } from "../Img";
import { Arrow } from "../Reveal";
import { usePreferStill } from "../../lib/hooks";

/** One sfeerbeeld per kind of event FEMM organises. */
const slides = ["stage-yellow", "wedding-tables-lights", "conference-audience", "dinner-candles", "crowd-hearts"];
const HOLD = 3500; // ms per picture: lively, still time to read
const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Homepage opening, three movements and no more:
 * 1. the headline rises in line by line, then text and buttons follow;
 * 2. the photographs dissolve into each other with a slow zoom (Ken Burns);
 * 3. when you scroll, the picture steps back into a rounded frame and the text drifts away.
 * One small pause button. With reduced motion or data saver: one still picture, nothing moves.
 */
export function Hero() {
  const reduced = useReducedMotion();
  const still = usePreferStill();
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [playing, setPlaying] = useState(true);
  const run = playing && !still;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const inset = useTransform(scrollYProgress, [0, 0.9], [0, 4]);
  const radius = useTransform(scrollYProgress, [0, 0.9], [0, 24]);
  const clip = useTransform([inset, radius], ([a, r]) => `inset(${a}% ${a}% ${a}% ${a}% round ${r}px)`);
  const textY = useTransform(scrollYProgress, [0, 0.8], [0, -60]);
  const textO = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  useEffect(() => {
    if (!run) return;
    const t = window.setTimeout(() => { setPrev(i); setI((i + 1) % slides.length); }, HOLD);
    return () => window.clearTimeout(t);
  }, [i, run]);

  useEffect(() => {
    if (!run) return;
    const img = new Image();
    img.src = src(slides[(i + 1) % slides.length], 1920);
  }, [i, run]);

  const line = (text: string, delay: number) => (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span className="block" initial={reduced ? false : { y: "105%" }} animate={{ y: "0%" }} transition={{ duration: 0.9, delay, ease: EASE }}>{text}</motion.span>
    </span>
  );
  const fade = (delay: number) => (reduced ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });

  return (
    <section ref={ref} aria-labelledby="hero-title" className="dark relative h-[92svh] min-h-[580px] max-h-[940px] overflow-hidden">
      <motion.div aria-hidden className="absolute inset-0 overflow-hidden" style={reduced ? undefined : { clipPath: clip }}>
        {slides.map((id, k) => (k === i || k === prev ? (
          <div key={id} className="absolute inset-0 transition-opacity duration-[1000ms] ease-out" style={{ opacity: k === i ? 1 : 0, zIndex: k === i ? 1 : 0 }}>
            <motion.div
              className="absolute inset-0"
              initial={reduced || still ? false : { scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: (HOLD + 1000) / 1000, ease: "linear" }}
            >
              <Img id={id} alt="" priority={k === 0} sizes="100vw" className="absolute inset-0" />
            </motion.div>
          </div>
        ) : null))}
        <div className="absolute inset-0 z-[2] bg-[linear-gradient(90deg,rgb(10_0_38/0.8)_0%,rgb(10_0_38/0.45)_45%,rgb(10_0_38/0.08)_80%),linear-gradient(0deg,rgb(10_0_38/0.55)_0%,transparent_45%)]" />
      </motion.div>

      <motion.div className="wrap relative flex h-full flex-col justify-end pb-[clamp(44px,8vh,84px)] pt-28" style={reduced ? undefined : { y: textY, opacity: textO }}>
        <motion.p className="eyebrow" {...fade(0.15)}>Evenementenbureau in Amsterdam</motion.p>
        <h1 id="hero-title" tabIndex={-1} className="h1 mt-3 max-w-[16ch] !text-[clamp(38px,4.6vw,68px)] outline-none">
          {line("Events die je voelt,", 0.25)}
          {line("tot in detail verzorgd.", 0.4)}
        </h1>
        <motion.p className="lead mt-5 max-w-[46ch] text-ivory/85" {...fade(0.75)}>Festivals, bedrijfsevents, bruiloften en privéfeesten. Wij bedenken, organiseren en regelen alles, van het eerste idee tot de dag erna.</motion.p>
        <motion.div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4" {...fade(0.9)}>
          <Link to="/contact" className="btn btn-primary">Plan een kennismaking</Link>
          <Link to="/projecten" className="tlink">Bekijk projecten <Arrow /></Link>
        </motion.div>
      </motion.div>

      {!still ? (
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="absolute bottom-5 right-[var(--gutter)] z-10 grid h-9 w-9 place-items-center rounded-full bg-ink/40 text-ivory ring-1 ring-ivory/30 backdrop-blur-sm transition-colors hover:bg-ink/70"
          aria-label={playing ? "Pauzeer de wisselende foto’s" : "Speel de wisselende foto’s af"}
          aria-pressed={!playing}
        >
          {playing ? (
            <svg viewBox="0 0 18 18" className="h-3.5 w-3.5" aria-hidden><path d="M6 4v10M12 4v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          ) : (
            <svg viewBox="0 0 18 18" className="h-3.5 w-3.5" aria-hidden><path d="M6 4l8 5-8 5z" fill="currentColor" /></svg>
          )}
        </button>
      ) : null}
    </section>
  );
}
