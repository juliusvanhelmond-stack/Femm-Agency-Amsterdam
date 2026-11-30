import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Arrow } from "../Reveal";
import { useMediaQuery, usePreferStill } from "../../lib/hooks";
import { site } from "../../content/site";

/**
 * Opening scene: a full-bleed showreel (a montage of licensed stills, no sound), the headline rising
 * line by line, and as you scroll the film steps back into a framed picture, like stepping out of the
 * moment into the agency. Phones, reduced motion and data saver get the still poster and a play button.
 */
export function Hero() {
  const reduced = useReducedMotion();
  const phone = useMediaQuery("(max-width: 767px)");
  const still = usePreferStill() || phone;
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const inset = useTransform(scrollYProgress, [0, 0.85], [0, 6]);
  const radius = useTransform(scrollYProgress, [0, 0.85], [0, 28]);
  const clip = useTransform([inset, radius], ([i, r]) => `inset(${i}% ${i}% ${i}% ${i}% round ${r}px)`);
  const textY = useTransform(scrollYProgress, [0, 0.8], [0, -90]);
  const textO = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  useEffect(() => setPlaying(!still), [still]);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (playing) v.play().catch(() => setPlaying(false));
    else v.pause();
  }, [playing]);

  const line = (t: React.ReactNode, i: number) => (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className="block"
        initial={reduced ? { opacity: 0 } : { y: "110%" }}
        animate={reduced ? { opacity: 1 } : { y: "0%" }}
        transition={{ duration: reduced ? 0.2 : 0.95, delay: reduced ? 0 : 0.05 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        {t}
      </motion.span>
    </span>
  );

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative h-[100svh] min-h-[620px] bg-ink">
      <motion.div className="absolute inset-0 overflow-hidden" style={reduced || still ? undefined : { clipPath: clip }}>
        <video
          ref={video}
          className="cover"
          muted
          loop
          playsInline
          preload={still ? "none" : "auto"}
          poster="/media/stage-yellow-960.webp"
          aria-label="Sfeermontage van gelicentieerde eventbeelden, zonder geluid"
        >
          <source src="/media/showreel.webm" type="video/webm" />
          <source src="/media/showreel.mp4" type="video/mp4" />
        </video>
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_0_38/0.55)_0%,rgb(10_0_38/0.15)_40%,rgb(10_0_38/0.85)_100%)]" />
        <div aria-hidden className="grain absolute inset-0" />
      </motion.div>

      <motion.div className="wrap relative flex h-full flex-col justify-end pb-10 pt-32 md:pb-14" style={reduced ? undefined : { y: textY, opacity: textO }}>
        <motion.p className="label text-gold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.8 }}>
          {site.descriptor}
        </motion.p>
        <h1 id="hero-title" className="h-xl mt-6 max-w-[11ch]">
          {line("Events die je", 0)}
          {line(<em className="text-lilac">voelt.</em>, 1)}
        </h1>
        <motion.div
          className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          initial={{ opacity: 0, y: reduced ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduced ? 0 : 0.35, duration: 0.7 }}
        >
          <p className="lead max-w-[36ch] text-ivory/90">Van eerste idee tot <em>the day after</em>. Festivals, bedrijfsevents, bruiloften en privéfeesten, tot in detail verzorgd.</p>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/werk" className="btn btn-gold">Ontdek ons werk <Arrow /></Link>
            <Link to="/contact" className="btn btn-line text-ivory">Let’s meet</Link>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="btn btn-line !px-0 w-[52px] justify-center text-ivory"
              aria-label={playing ? "Pauzeer de sfeermontage" : "Speel de sfeermontage af"}
              aria-pressed={!playing}
            >
              {playing ? (
                <svg viewBox="0 0 18 18" aria-hidden><path d="M6 4v10M12 4v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
              ) : (
                <svg viewBox="0 0 18 18" aria-hidden><path d="M6 4l8 5-8 5z" fill="currentColor" /></svg>
              )}
            </button>
          </div>
        </motion.div>
        <p className="small mt-8 text-lilac/80">Sfeermontage van gelicentieerde beelden, geen FEMM-projecten. Zonder geluid.</p>
      </motion.div>
    </section>
  );
}
