/**
 * Hover image list (FEMM build, after the "Hover Image List" / "services with animated hover modal"
 * patterns on 21st.dev): on desktop a framed picture follows the cursor along the rows; on touch and
 * keyboard the picture sits beside the focused row. Each row is a real link.
 */
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";

export type HoverItem = { to: string; kicker: string; title: string; text: string; image: string; alt: string };

export function HoverImageList({ items }: { items: HoverItem[] }) {
  const reduced = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 });

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !box.current) return;
    const r = box.current.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <div ref={box} className="relative" onPointerMove={move} onPointerLeave={() => setActive(null)}>
      <ul>
        {items.map((it, i) => (
          <li key={it.to} className="border-t border-ink/15 last:border-b">
            <Link
              to={it.to}
              onPointerEnter={() => setActive(i)}
              onFocus={(e) => {
                setActive(i);
                if (box.current) {
                  const r = box.current.getBoundingClientRect();
                  const t = e.currentTarget.getBoundingClientRect();
                  x.set(r.width * 0.78);
                  y.set(t.top - r.top + t.height / 2);
                }
              }}
              onBlur={() => setActive(null)}
              className="group grid gap-x-8 gap-y-2 py-8 md:grid-cols-[10rem_1fr_auto] md:items-baseline md:py-10"
            >
              <span className="label text-mauve">{it.kicker}</span>
              <span>
                <span className="h-md block transition-[transform,color] duration-500 ease-out group-hover:translate-x-3 group-hover:italic group-focus-visible:italic">{it.title}</span>
                <span className="body mt-3 block max-w-[54ch] text-ink/75">{it.text}</span>
              </span>
              <span aria-hidden className="label hidden transition-transform duration-500 group-hover:translate-x-2 md:block">Bekijk →</span>
              <img src={it.image} alt="" loading="lazy" className="mt-4 aspect-[16/10] w-full rounded-[14px] object-cover md:hidden" />
            </Link>
          </li>
        ))}
      </ul>
      {!reduced ? (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-10 hidden h-[300px] w-[240px] overflow-hidden rounded-[16px] md:block"
          style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
          animate={{ opacity: active === null ? 0 : 1, scale: active === null ? 0.6 : 1, rotate: active === null ? -6 : 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {items.map((it, i) => (
            <img key={it.to} src={it.image} alt="" className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300" style={{ opacity: active === i ? 1 : 0 }} />
          ))}
        </motion.div>
      ) : null}
    </div>
  );
}
