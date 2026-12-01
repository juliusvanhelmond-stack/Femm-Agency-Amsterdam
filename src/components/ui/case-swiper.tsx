import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Img } from "../Img";
import { Arrow } from "../Reveal";
import type { Case } from "../../content/cases";

/**
 * Featured projects as a swipe row: big photographs, a title, nothing more.
 * Native horizontal scroll with snap points (swipe on touch, trackpad or drag with the mouse),
 * arrow buttons on larger screens and a thin progress line. The next card peeks in to invite a swipe.
 */
export function CaseSwiper({ items, label }: { items: Case[]; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [progress, setProgress] = useState(0);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  const update = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft > max - 8);
    setProgress(max > 0 ? el.scrollLeft / max : 1);
  };
  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 20), behavior: "smooth" });
  };

  // drag to swipe with a mouse (touch and trackpads scroll natively)
  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !track.current) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || !track.current) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) {
      d.moved = true;
      track.current.style.scrollSnapType = "none";
      track.current.scrollLeft = d.left - dx;
    }
  };
  const onUp = () => {
    const el = track.current;
    if (el) el.style.scrollSnapType = "";
    setTimeout(() => { drag.current = null; }, 0);
  };

  return (
    <div>
      <div className="mb-6 hidden justify-end gap-2 sm:flex">
        <button type="button" onClick={() => step(-1)} disabled={atStart} aria-label="Vorige projecten" className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-ink/20 transition hover:bg-ink hover:text-ivory disabled:pointer-events-none disabled:opacity-30">
          <span className="rotate-180"><Arrow /></span>
        </button>
        <button type="button" onClick={() => step(1)} disabled={atEnd} aria-label="Volgende projecten" className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-ink/20 transition hover:bg-ink hover:text-ivory disabled:pointer-events-none disabled:opacity-30">
          <Arrow />
        </button>
      </div>
      <ul
        ref={track}
        aria-label={label}
        tabIndex={0}
        onScroll={update}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        onClickCapture={(e) => { if (drag.current?.moved) { e.preventDefault(); e.stopPropagation(); } }}
        className="no-scrollbar -mr-[var(--gutter)] flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 pr-[var(--gutter)] outline-none active:cursor-grabbing"
      >
        {items.map((c) => (
          <li key={c.slug} className="w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-[31%]">
            <Link to={`/projecten/${c.slug}`} draggable={false} className="group block select-none">
              <div className="frame aspect-[4/5]">
                {c.cover ? (
                  <Img id={c.cover} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 44vw, 78vw" className="pointer-events-none absolute inset-0" />
                ) : (
                  <div className="absolute inset-0 flex items-end bg-[linear-gradient(160deg,rgb(var(--mist)),rgb(var(--blush)))] p-7">
                    <p className="max-w-[22ch] text-[19px] font-medium leading-snug text-ink/80">“{c.quote.text}”</p>
                  </div>
                )}
              </div>
              <p className="small mt-4 text-ink/55">{c.categoryLabel}</p>
              <h3 className="h3 mt-0.5 flex items-center gap-2">{c.title} <span className="translate-x-0 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"><Arrow /></span></h3>
            </Link>
          </li>
        ))}
      </ul>
      <div aria-hidden className="mt-6 h-[2px] w-full overflow-hidden rounded bg-ink/10">
        <div className="h-full origin-left bg-ink transition-transform duration-300" style={{ transform: `scaleX(${Math.max(0.12, progress)})` }} />
      </div>
    </div>
  );
}
