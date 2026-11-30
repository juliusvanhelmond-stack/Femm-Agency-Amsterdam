/**
 * Hover image list (FEMM build, after the "Hover Image List" / "services with animated hover modal"
 * patterns on 21st.dev). Desktop with a mouse: one floating photo (320 x 220) drifts after the cursor
 * along the rows, tilts slightly in the direction of travel and crossfades per row. Keyboard focus or
 * reduced motion: the photo sits still beside the focused or hovered row. Touch and phones: nothing
 * floats; each row shows its own photo inline. Every row is a real link.
 */
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { finePointer, useFollowPointer } from "../../lib/useFollowPointer";
import { usePrefersReducedMotion } from "../../lib/hooks";

export type HoverItem = { to: string; kicker: string; title: string; text: string; image: string; alt: string };

const W = 320, H = 220;

export function HoverImageList({ items }: { items: HoverItem[] }) {
  const reduced = usePrefersReducedMotion();
  const [fine, setFine] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const pinned = useRef<HTMLElement | null>(null); // row the photo sits beside (focus / reduced motion)
  const { ref, moveTo, reset } = useFollowPointer<HTMLDivElement>({ lerp: 0.15, tilt: 3 });

  useEffect(() => setFine(finePointer()), []);

  const pinBeside = (row: HTMLElement) => {
    pinned.current = row;
    const r = row.getBoundingClientRect();
    const gap = r.width > 1100 ? 150 : 70;
    moveTo(r.right - W - gap, r.top + r.height / 2 - H / 2, true);
  };

  // keep a pinned photo with its row while the page scrolls
  useEffect(() => {
    if (active === null) return;
    const on = () => pinned.current && pinBeside(pinned.current);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  });

  const leave = () => {
    setActive(null);
    pinned.current = null;
    reset();
  };

  return (
    <div
      className="relative"
      onPointerMove={(e) => {
        if (!fine || reduced || e.pointerType !== "mouse") return;
        pinned.current = null;
        moveTo(e.clientX + 28, e.clientY - H / 2);
      }}
      onPointerLeave={leave}
    >
      <ul>
        {items.map((it, i) => (
          <li key={it.to} className="border-t border-ink/15 last:border-b">
            <Link
              to={it.to}
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                setActive(i);
                if (reduced) pinBeside(e.currentTarget);
              }}
              onFocus={(e) => {
                if (!e.currentTarget.matches(":focus-visible")) return;
                setActive(i);
                pinBeside(e.currentTarget);
              }}
              onBlur={leave}
              className="group grid gap-x-8 gap-y-2 py-8 md:grid-cols-[10rem_1fr_auto] md:items-baseline md:py-10"
            >
              <span className="label text-mauve">{it.kicker}</span>
              <span>
                <span className="h-md block transition-[transform,color] duration-500 ease-out group-hover:translate-x-3">{it.title}</span>
                <span className="body mt-3 block max-w-[54ch] text-ink/75">{it.text}</span>
              </span>
              <span aria-hidden className="label hidden transition-transform duration-500 group-hover:translate-x-2 md:block">Bekijk →</span>
              <img src={it.image} alt="" loading="lazy" className="mt-4 aspect-[16/10] w-full rounded-[14px] object-cover md:hidden" />
            </Link>
          </li>
        ))}
      </ul>
      {fine ? (
        <div ref={ref} aria-hidden className="pointer-events-none fixed left-0 top-0 z-30 will-change-transform" style={{ width: W, height: H }}>
          <div
            className="relative h-full w-full overflow-hidden rounded-[16px] shadow-[0_24px_60px_-20px_rgb(10_0_38/0.55)] transition-[opacity,transform] duration-300 ease-out"
            style={{ opacity: active === null ? 0 : 1, transform: `scale(${active === null ? 0.9 : 1})` }}
          >
            {items.map((it, i) => (
              <img key={it.to} src={it.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300" style={{ opacity: active === i ? 1 : 0 }} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
