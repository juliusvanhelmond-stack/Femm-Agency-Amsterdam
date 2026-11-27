import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { useMediaQuery, usePreferStill } from "../lib/hooks";
import { site } from "../content/site";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Opening scene. The headline is a sentence with one word shown instead of said:
 * "Events die je [showreel] voelt." Scrolling opens that strip into a full-bleed showreel
 * (a clip-path on one video layer, driven by CSS variables). With reduced motion or data saver
 * the strip stays a still poster and the page scrolls on normally.
 */
export function Hero() {
  const preferStill = usePreferStill();
  const reduced = useReducedMotion();
  const phone = useMediaQuery("(max-width: 767px)");
  // Phones, reduced motion and data saver get the still strip (poster) with a play button.
  const still = preferStill || !!reduced || phone;
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLSpanElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  // Autoplay only when allowed; the button always works.
  useEffect(() => setPlaying(!still), [still]);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (playing) v.play().catch(() => setPlaying(false));
    else v.pause();
  }, [playing]);

  // Pause while off screen.
  useEffect(() => {
    const v = video.current;
    const s = section.current;
    if (!v || !s || !playing) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.02 });
    io.observe(s);
    return () => io.disconnect();
  }, [playing]);

  // Strip -> full bleed. One read per frame, writes only CSS variables.
  useEffect(() => {
    const s = section.current;
    const st = stage.current;
    const sl = slot.current;
    if (!s || !st || !sl) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = still ? 0 : clamp01(-s.getBoundingClientRect().top / Math.max(1, s.offsetHeight - window.innerHeight));
      const k = clamp01(p / 0.8);
      const e = k * k * (3 - 2 * k);
      const c = st.getBoundingClientRect();
      const r = sl.getBoundingClientRect();
      const t = (r.top - c.top) * (1 - e);
      const l = (r.left - c.left) * (1 - e);
      const b = (c.bottom - r.bottom) * (1 - e);
      const rt = (c.right - r.right) * (1 - e);
      const set = (n: string, v: string) => st.style.setProperty(n, v);
      set("--clip", `inset(${t.toFixed(1)}px ${rt.toFixed(1)}px ${b.toFixed(1)}px ${l.toFixed(1)}px round ${(14 * (1 - e)).toFixed(1)}px)`);
      set("--btn-x", `${(c.width - rt - 60).toFixed(1)}px`);
      set("--btn-y", `${Math.max(t + 12, window.innerWidth < 768 ? 84 : 96).toFixed(1)}px`);
      set("--words", (1 - clamp01(p / 0.35)).toFixed(3));
      set("--words-y", `${(-clamp01(p / 0.35) * 40).toFixed(1)}px`);
      set("--scrim", (clamp01((p - 0.3) / 0.5) * 0.45).toFixed(3));
      set("--cap", clamp01((p - 0.7) / 0.25).toFixed(3));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    // Fonts change the slot's position once they load.
    document.fonts?.ready.then(update);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, [still]);

  const word = (text: string, delay: number, cls = "") => (
    <span className={`block overflow-hidden pb-[0.06em] ${cls}`}>
      <motion.span
        className="block"
        initial={reduced ? { opacity: 0 } : { y: "105%" }}
        animate={reduced ? { opacity: 1 } : { y: "0%" }}
        transition={{ duration: reduced ? 0.2 : 0.9, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {text}
      </motion.span>
    </span>
  );

  return (
    <section
      ref={section}
      aria-labelledby="hero-title"
      className={`relative -mt-[72px] bg-midnight md:-mt-[84px] ${still ? "" : "h-[190svh]"}`}
    >
      <div ref={stage} className={`${still ? "relative" : "sticky top-0 h-[100svh]"} flex min-h-[100svh] flex-col justify-between overflow-hidden pb-8 pt-[104px] md:pb-10 md:pt-[128px]`}>
        {/* The showreel: one video layer, clipped to the strip inside the sentence. */}
        <motion.div
          aria-hidden
          className="absolute inset-0 bg-night"
          style={{ clipPath: "var(--clip, inset(50% 50% 50% 50%))" }}
          initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduced ? 0.2 : 1.2, delay: reduced ? 0 : 0.35, ease: [0.65, 0, 0.35, 1] }}
        >
          <video
            ref={video}
            className="media-cover"
            muted
            loop
            playsInline
            preload={still ? "none" : "auto"}
            poster="/media/stage-yellow-960.webp"
            width={1280}
            height={640}
          >
            <source src="/media/showreel.webm" type="video/webm" />
            <source src="/media/showreel.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-midnight" style={{ opacity: "var(--scrim, 0)" }} />
        </motion.div>

        <div className="wrap relative flex flex-1 flex-col justify-center">
          <motion.p
            className="t-caps mb-6 text-lilac md:mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduced ? 0.2 : 0.8, delay: reduced ? 0 : 0.05 }}
            style={{ opacity: "var(--words, 1)" }}
          >
            Event management &amp; marketing · Amsterdam
          </motion.p>
          <h1 id="hero-title" className="t-display">
            <span className="sr-only">Events die je voelt.</span>
            <span aria-hidden className="block" style={{ opacity: "var(--words, 1)", transform: "translateY(var(--words-y, 0px))" }}>
              {word("Events die je", 0.1)}
              <span className="mt-[0.06em] flex flex-col gap-[0.08em] md:flex-row md:items-baseline md:gap-0">
                {/* the slot the video is clipped to */}
                <span
                  ref={slot}
                  className="block max-md:aspect-[2/1] max-md:w-full md:mx-[0.12em] md:h-[0.74em] md:min-w-0 md:flex-1 md:translate-y-[0.02em]"
                />
                {word("voelt.", 0.25, "t-grace pr-[0.08em] text-[1.12em] leading-[0.8]")}
              </span>
            </span>
          </h1>
        </div>

        <button
          type="button"
          className="btn btn-quiet absolute left-0 top-0 z-10 h-12 w-12 justify-center px-0"
          style={{ transform: "translate(var(--btn-x, -200px), var(--btn-y, -200px))" }}
          onClick={() => setPlaying((p) => !p)}
          aria-pressed={!playing}
          aria-label={playing ? "Pauzeer de showreel" : "Speel de showreel af"}
        >
          {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
        </button>

        <div className="wrap relative mt-10 grid grid-cols-1 items-end gap-6 md:grid-cols-12">
          <motion.p
            className="t-statement max-w-[30ch] md:col-span-6"
            initial={{ opacity: 0, y: reduced ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0.2 : 0.8, delay: reduced ? 0 : 0.9 }}
          >
            {site.descriptor}. Van eerste idee tot <span lang="en">the day after</span>.
          </motion.p>
          <motion.div
            className="flex flex-wrap items-center gap-3 md:col-span-6 md:justify-end"
            initial={{ opacity: 0, y: reduced ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0.2 : 0.8, delay: reduced ? 0 : 1.05 }}
          >
            <Link to="/werk" className="btn btn-spot">
              Ontdek ons werk <span className="btn-arrow" aria-hidden>→</span>
            </Link>
            <Link to="/contact#briefing" className="btn btn-quiet">Let’s meet</Link>
          </motion.div>
          <p className="t-small text-lilac md:col-span-12" style={{ opacity: still ? 1 : "var(--cap, 0)" }}>
            Showreel: sfeermontage van gelicentieerde foto’s, geen FEMM-projecten. Zonder geluid.
          </p>
        </div>
      </div>
    </section>
  );
}
