/**
 * Sticky steps (FEMM build): a scroll story where the picture column stays put on desktop and changes
 * with the step you are reading, while a thin gold line fills to show progress. On phones it is a
 * normal document flow. No scroll-jacking: the page scrolls natively.
 */
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";

export type Step = { label: string; title: string; text: string[]; image: string; alt: string };

export function StickySteps({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const els = ref.current?.querySelectorAll<HTMLElement>("[data-step]");
    if (!els) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.step))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid12 relative gap-y-12">
      <div className="col-span-12 hidden md:col-span-5 md:block">
        <div className="sticky top-[18vh] aspect-[4/5] overflow-hidden rounded-[20px] bg-plum">
          {steps.map((s, i) => (
            <img
              key={s.label}
              src={s.image}
              alt={i === active ? s.alt : ""}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[900ms] ease-out"
              style={{ opacity: i === active ? 1 : 0, transform: i === active ? "scale(1)" : "scale(1.06)" }}
            />
          ))}
          <p className="label absolute bottom-5 left-5 rounded-full bg-ink/70 px-4 py-2 text-ivory">{steps[active].label}</p>
        </div>
      </div>
      <div className="relative col-span-12 md:col-span-6 md:col-start-7">
        <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-ivory/15" />
        <motion.span aria-hidden className="absolute left-0 top-0 h-full w-px origin-top bg-gold" style={{ scaleY: fill }} />
        <ol>
          {steps.map((s, i) => (
            <li key={s.label} data-step={i} className="relative min-h-[70vh] pb-24 pl-10 last:min-h-0 last:pb-0 md:pl-16">
              <span aria-hidden className={`absolute -left-[5px] top-3 h-[11px] w-[11px] rounded-full transition-colors duration-500 ${i <= active ? "bg-gold" : "bg-ivory/30"}`} />
              <p className="label text-gold">{s.label}</p>
              <h3 className="h-lg mt-4">{s.title}</h3>
              {s.text.map((t) => <p key={t} className="body mt-5 max-w-[48ch] text-ivory/85">{t}</p>)}
              <img src={s.image} alt={s.alt} loading="lazy" className="mt-8 aspect-[4/3] w-full rounded-[16px] object-cover md:hidden" />
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
