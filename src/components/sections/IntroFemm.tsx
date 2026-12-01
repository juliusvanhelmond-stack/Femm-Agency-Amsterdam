import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Img } from "../Img";
import { TextLink } from "../Reveal";

const EASE = [0.22, 1, 0.36, 1] as const;
const values = ["Rust onder druk", "Heldere communicatie", "Oog voor elk detail"];

/** Small four-point sparkle, the decorative accent of this section. */
const Sparkle = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor"><path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0z" /></svg>
);

/**
 * "Over FEMM" on the homepage: warm and lively without shouting.
 * - The headline rises in; a lilac stroke draws itself under "beleving".
 * - Three values pop in one after another, each with a small sparkle.
 * - A layered photo collage drifts at three speeds while you scroll, with a slowly turning round label.
 * - A soft lilac glow breathes in the background.
 * Reduced motion: everything is shown in its end state.
 */
export function IntroFemm() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const y3 = useTransform(scrollYProgress, [0, 1], [-20, 50]);
  const rot = useTransform(scrollYProgress, [0, 1], [-4, 3]);
  const inView = { once: true, margin: "0px 0px -15% 0px" } as const;

  return (
    <section ref={ref} aria-labelledby="intro-title" className="relative overflow-hidden bg-[linear-gradient(180deg,rgb(var(--ivory))_0%,rgb(var(--blush))_100%)] py-[clamp(88px,10vw,150px)]">
      <div aria-hidden className="intro-glow pointer-events-none absolute -left-[10%] top-[10%] h-[520px] w-[520px] rounded-full bg-lilac/35 blur-[90px]" />
      <div aria-hidden className="intro-glow pointer-events-none absolute -right-[8%] bottom-[-10%] h-[420px] w-[420px] rounded-full bg-[#f2c6cf]/50 blur-[90px] [animation-delay:-6s]" />

      <div className="wrap relative grid items-center gap-14 md:grid-cols-[1fr_1fr] md:gap-16">
        <div>
          <motion.p className="eyebrow flex items-center gap-2" initial={{ opacity: 0, y: reduced ? 0 : 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView} transition={{ duration: 0.6, ease: EASE }}>
            <Sparkle className="h-3.5 w-3.5 text-mauve" /> Over FEMM
          </motion.p>
          <motion.h2 id="intro-title" className="h2 mt-3 max-w-[20ch] !text-[clamp(30px,3.2vw,48px)]" initial={{ opacity: 0, y: reduced ? 0 : 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView} transition={{ duration: 0.9, ease: EASE }}>
            Bij FEMM draait alles om{" "}
            <span className="relative inline-block whitespace-nowrap">
              beleving
              <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden className="absolute -bottom-[0.18em] left-0 h-[0.32em] w-full overflow-visible text-lilac">
                <motion.path d="M3 13 C 50 4, 120 4, 197 10" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round"
                  initial={{ pathLength: reduced ? 1 : 0 }} whileInView={{ pathLength: 1 }} viewport={inView} transition={{ duration: 0.9, delay: 0.5, ease: EASE }} />
              </svg>
            </span>
            , met jouw gasten in het middelpunt.
          </motion.h2>
          <motion.p className="body measure mt-6 text-ink/80" initial={{ opacity: 0, y: reduced ? 0 : 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView} transition={{ duration: 0.8, delay: 0.15, ease: EASE }}>
            FEMM Agency is een creatief evenementenbureau uit Amsterdam. Mirjam is het gezicht van FEMM en je vaste aanspreekpunt, van de eerste kennismaking tot de dag erna. Voor elke opdracht stelt ze het juiste team samen uit een vertrouwd netwerk van specialisten.
          </motion.p>
          <ul className="mt-7 flex flex-wrap gap-2.5" aria-label="Wat klanten steeds noemen">
            {values.map((v, k) => (
              <motion.li
                key={v}
                className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-[15px] font-medium shadow-[0_6px_20px_-10px_rgb(var(--ink)/0.25)] backdrop-blur"
                initial={{ opacity: 0, scale: reduced ? 1 : 0.85, y: reduced ? 0 : 8 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={inView}
                transition={{ duration: 0.5, delay: 0.45 + k * 0.12, ease: [0.34, 1.56, 0.64, 1] }}
              >
                <Sparkle className="h-3 w-3 text-mauve" /> {v}
              </motion.li>
            ))}
          </ul>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={inView} transition={{ duration: 0.6, delay: 0.85 }}>
            <TextLink to="/over-femm" className="mt-8">Leer FEMM kennen</TextLink>
          </motion.div>
        </div>

        {/* layered collage */}
        <div className="relative mx-auto aspect-[1/1] w-full max-w-[560px]" aria-hidden>
          <motion.div className="absolute left-[6%] top-[8%] w-[68%] overflow-hidden rounded-[18px] shadow-[0_30px_60px_-25px_rgb(var(--ink)/0.45)]" style={reduced ? undefined : { y: y1, rotate: rot }}>
            <div className="relative aspect-[4/5]"><Img id="rings-rose-femm" alt="" sizes="(min-width: 768px) 32vw, 66vw" className="absolute inset-0" /></div>
          </motion.div>
          <motion.div className="absolute right-0 top-0 w-[40%] overflow-hidden rounded-[14px] shadow-[0_24px_50px_-20px_rgb(var(--ink)/0.45)]" style={reduced ? undefined : { y: y2, rotate: 4 }}>
            <div className="relative aspect-[3/4]"><Img id="table-namecard" alt="" sizes="(min-width: 768px) 20vw, 40vw" className="absolute inset-0" /></div>
          </motion.div>
          <motion.div className="absolute bottom-[2%] right-[4%] w-[44%] overflow-hidden rounded-[14px] shadow-[0_24px_50px_-20px_rgb(var(--ink)/0.45)]" style={reduced ? undefined : { y: y3, rotate: -3 }}>
            <div className="relative aspect-[4/3]"><Img id="dinner-candles" alt="" sizes="(min-width: 768px) 22vw, 44vw" className="absolute inset-0" /></div>
          </motion.div>
          {/* slowly turning round label */}
          <div className="absolute -left-[2%] bottom-[6%] grid h-[118px] w-[118px] place-items-center rounded-full bg-ink text-ivory shadow-lg md:h-[132px] md:w-[132px]">
            <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 h-full w-full">
              <defs><path id="femm-circle" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
              <text fill="currentColor" fontSize="9.6" fontWeight="600" letterSpacing="1.5"><textPath href="#femm-circle">VAN EERSTE IDEE · TOT THE DAY AFTER · </textPath></text>
            </svg>
            <Sparkle className="h-6 w-6 text-lilac" />
          </div>
        </div>
      </div>
    </section>
  );
}
