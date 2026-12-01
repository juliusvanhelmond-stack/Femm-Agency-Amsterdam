/**
 * Sticky steps: the way of working as a short scroll story. On desktop the picture stays put and changes
 * with the step you are reading, while a thin line fills to show progress. On phones it is normal flow.
 * No numbering: each step is named. Native scroll.
 */
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { src } from "../Img";
import { media } from "../../content/media";

export type Step = { name: string; title: string; text: string[]; image: string };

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
    <div ref={ref} className="relative grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
      <div className="hidden md:block">
        <div className="frame sticky top-[16vh] aspect-[4/5]">
          {steps.map((s, i) => (
            <img
              key={s.name}
              src={src(s.image, 1280)}
              alt={i === active ? media[s.image].alt : ""}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[900ms] ease-out"
              style={{ opacity: i === active ? 1 : 0, transform: i === active ? "scale(1)" : "scale(1.05)" }}
            />
          ))}
          <p className="absolute bottom-4 left-4 rounded-full bg-ivory/90 px-3.5 py-1.5 text-[14px] font-semibold">{steps[active].name}</p>
        </div>
      </div>
      <div className="relative">
        <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-ink/15" />
        <motion.span aria-hidden className="absolute left-0 top-0 h-full w-px origin-top bg-mauve" style={{ scaleY: fill }} />
        <ul>
          {steps.map((s, i) => (
            <li key={s.name} data-step={i} className="relative pb-16 pl-8 last:pb-0 md:min-h-[55vh] md:pl-12 md:last:min-h-0">
              <span aria-hidden className={`absolute -left-[5px] top-2 h-[11px] w-[11px] rounded-full transition-colors duration-500 ${i <= active ? "bg-mauve" : "bg-ink/20"}`} />
              <p className="eyebrow">{s.name}</p>
              <h3 className="h2 mt-2">{s.title}</h3>
              {s.text.map((t) => <p key={t} className="body measure mt-4 text-ink/80">{t}</p>)}
              <img src={src(s.image, 1280)} alt={media[s.image].alt} loading="lazy" className="mt-6 aspect-[4/3] w-full rounded-[var(--radius)] object-cover md:hidden" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
