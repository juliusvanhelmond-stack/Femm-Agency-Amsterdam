import { useCallback, useEffect, useRef } from "react";

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

/**
 * One small engine for everything that floats after the pointer (the expertise photo, the
 * "Bekijk de case" label). Put the returned ref on a `position: fixed; left: 0; top: 0` element;
 * `moveTo` sets where it should go and a requestAnimationFrame loop lets it drift there
 * (lerp per frame), with a slight tilt in the direction of travel. The loop stops when it arrives.
 */
export function useFollowPointer<T extends HTMLElement>({ lerp = 0.15, tilt = 3 }: { lerp?: number; tilt?: number } = {}) {
  const ref = useRef<T>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const rot = useRef(0);
  const raf = useRef(0);
  const fresh = useRef(true);

  const paint = () => {
    const el = ref.current;
    if (el) el.style.transform = `translate3d(${pos.current.x.toFixed(2)}px, ${pos.current.y.toFixed(2)}px, 0) rotate(${rot.current.toFixed(2)}deg)`;
  };

  const tick = useCallback(() => {
    const p = pos.current, t = target.current;
    const dx = (t.x - p.x) * lerp;
    p.x += dx;
    p.y += (t.y - p.y) * lerp;
    rot.current += (clamp(dx * 0.35, -tilt, tilt) - rot.current) * 0.2;
    paint();
    const moving = Math.abs(t.x - p.x) > 0.2 || Math.abs(t.y - p.y) > 0.2 || Math.abs(rot.current) > 0.02;
    raf.current = moving ? requestAnimationFrame(tick) : 0;
  }, [lerp, tilt]);

  /** Go to (x, y) in viewport pixels. `instant` jumps without drifting (first appearance, focus, reduced motion). */
  const moveTo = useCallback((x: number, y: number, instant = false) => {
    target.current = { x, y };
    if (instant || fresh.current) {
      fresh.current = false;
      pos.current = { x, y };
      rot.current = 0;
      paint();
      if (instant) return;
    }
    if (!raf.current) raf.current = requestAnimationFrame(tick);
  }, [tick]);

  /** Forget the last position, so the next appearance starts at the pointer instead of drifting in from afar. */
  const reset = useCallback(() => {
    fresh.current = true;
  }, []);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  return { ref, moveTo, reset };
}

/** True on a device with a precise pointer (mouse, trackpad) and a desktop-sized window. */
export const finePointer = () => typeof window !== "undefined" && window.matchMedia("(pointer: fine) and (min-width: 768px)").matches;
