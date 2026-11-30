import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { Chapter } from "../../content/day";

type Ctx = { current: Chapter | null; set: (c: Chapter | null) => void };
const DayCtx = createContext<Ctx>({ current: null, set: () => {} });

export function DayProvider({ children }: { children: ReactNode }) {
  const [current, set] = useState<Chapter | null>(null);
  return <DayCtx.Provider value={{ current, set }}>{children}</DayCtx.Provider>;
}
export const useDay = () => useContext(DayCtx);

/** A chapter of the day. When it crosses the middle of the screen, the clock in the header moves on. */
export function ChapterSection({ chapter, className = "", children, labelledBy }: { chapter: Chapter; className?: string; children: ReactNode; labelledBy?: string }) {
  const ref = useRef<HTMLElement>(null);
  const { set } = useDay();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && set(chapter), { rootMargin: "-50% 0px -50% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [chapter, set]);
  useEffect(() => () => set(null), [set]);
  return (
    <section ref={ref} id={chapter.id} aria-labelledby={labelledBy} data-tone={chapter.tone} className={`relative scroll-mt-[72px] [overflow-x:clip] ${className}`}>
      {children}
    </section>
  );
}

/** The time stamp that opens each chapter, like a line in a run sheet. */
export function TimeStamp({ chapter, light = false }: { chapter: Chapter; light?: boolean }) {
  return (
    <p className={`flex items-baseline gap-4 ${light ? "text-ivory" : "text-ink"}`}>
      <span className="t-grace text-[clamp(34px,3.4vw,52px)] leading-none text-[color:var(--stamp,var(--c-violet))]">{chapter.time}</span>
      <span className="t-caps">{chapter.label}</span>
    </p>
  );
}
