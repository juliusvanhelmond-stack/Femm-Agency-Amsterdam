import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { Img } from "./Img";

/* ───────────── Signature: backstage to spotlight ─────────────
   A circle of light (the FEMM ring) opens from a dark, empty venue onto a full room.
   Progress is read once per animation frame and written to CSS variables; only clip-path,
   transform and opacity change. No scroll-jacking: the page scrolls natively past a sticky stage. */
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));

export function Spotlight() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    let raf = 0;
    let visible = false;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = clamp01(-r.top / Math.max(1, el.offsetHeight - window.innerHeight));
      const k = seg(p, 0.06, 0.72);
      const eased = k * k * (3 - 2 * k);
      const rPct = 6 + eased * 118;
      // CSS circle() percentages resolve against sqrt((w² + h²) / 2); keep the drawn ring on the edge of the light.
      const ref = Math.sqrt((window.innerWidth ** 2 + window.innerHeight ** 2) / 2);
      el.style.setProperty("--r", `${rPct.toFixed(2)}%`);
      el.style.setProperty("--ring", ((2 * rPct * ref) / 100 / 200).toFixed(3));
      el.style.setProperty("--ring-o", (1 - seg(p, 0.45, 0.72)).toFixed(3));
      el.style.setProperty("--bg-s", (1.08 - p * 0.08).toFixed(3));
      el.style.setProperty("--fg-s", (1.14 - eased * 0.14).toFixed(3));
      el.style.setProperty("--l1", (1 - seg(p, 0.08, 0.3)).toFixed(3));
      el.style.setProperty("--l2", seg(p, 0.5, 0.72).toFixed(3));
    };
    const onScroll = () => { if (visible && !raf) raf = requestAnimationFrame(update); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) update(); });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [reduced]);

  if (reduced) {
    return (
      <section aria-labelledby="spot-title" className="relative bg-midnight text-ivory">
        <div className="relative h-[80svh] overflow-hidden">
          <Img id="gala-dinner" sizes="100vw" className="absolute inset-0" />
          <div className="absolute inset-0 bg-midnight/55" />
          <div className="wrap relative flex h-full flex-col justify-end gap-3 pb-12">
            <p className="t-head text-lilac">Eerst backstage.</p>
            <h2 id="spot-title" className="t-head">Dan gaat het <em>licht aan.</em></h2>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} aria-labelledby="spot-title" className="spot relative h-[220svh] bg-midnight text-ivory">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0 will-change-transform" style={{ transform: "scale(var(--bg-s, 1.08))" }}>
          <Img id="olofskapel-interior" sizes="100vw" className="absolute inset-0" imgClassName="media-cover grayscale" alt="" />
          <div className="absolute inset-0 bg-midnight/75" />
        </div>
        <div className="absolute inset-0" style={{ clipPath: "circle(var(--r, 6%) at 50% 50%)" }}>
          <div className="absolute inset-0 will-change-transform" style={{ transform: "scale(var(--fg-s, 1.14))" }}>
            <Img id="gala-dinner" sizes="100vw" className="absolute inset-0" />
          </div>
          <div className="absolute inset-0 bg-midnight/30" />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[200px] w-[200px] rounded-full border-2 border-spot"
          style={{ transform: "translate(-50%, -50%) scale(var(--ring, 0.8))", opacity: "var(--ring-o, 1)" }}
        />
        <p className="t-head wrap absolute inset-x-0 top-[16svh] text-lilac" style={{ opacity: "var(--l1, 1)" }}>
          Eerst backstage.
        </p>
        <h2 id="spot-title" className="t-head wrap absolute inset-x-0 bottom-[10svh] max-w-[14ch]" style={{ opacity: "var(--l2, 0)", transform: "translateY(calc((1 - var(--l2, 0)) * 32px))" }}>
          Dan gaat het <em>licht aan.</em>
        </h2>
      </div>
    </section>
  );
}
