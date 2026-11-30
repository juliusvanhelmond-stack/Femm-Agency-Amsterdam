/**
 * "Bekijk de case": a round gold label that follows the mouse over a case card, on the shared
 * useFollowPointer engine (the same one that floats the expertise photo). The card itself stays an
 * ordinary link. Touch and phones: no label. Reduced motion: no following; the card shows a fixed
 * label in its top right corner instead (see `.case-cursor-static`).
 */
import { useEffect, useState, type PointerEvent } from "react";
import { finePointer, useFollowPointer } from "../../lib/useFollowPointer";
import { usePrefersReducedMotion } from "../../lib/hooks";

const R = 48; // half of the 96 px label

export function useCaseCursor() {
  const reduced = usePrefersReducedMotion();
  const [fine, setFine] = useState(false);
  const [on, setOn] = useState(false);
  const { ref, moveTo, reset } = useFollowPointer<HTMLDivElement>({ lerp: 0.2, tilt: 0 });
  useEffect(() => setFine(finePointer()), []);
  const follow = fine && !reduced;

  const bind = follow
    ? {
        onPointerMove: (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          moveTo(e.clientX - R, e.clientY - R);
          if (!on) setOn(true);
        },
        onPointerLeave: () => {
          setOn(false);
          reset();
        },
      }
    : {};

  const label = follow ? (
    <div ref={ref} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[45]">
      <div className="case-cursor" data-on={on}>Bekijk<br />de case</div>
    </div>
  ) : null;

  return { bind, label, staticLabel: fine && reduced, active: on };
}
