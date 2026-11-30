/**
 * Marquee (FEMM build): a slow, endless line of names. Pauses on hover and focus, has a visible
 * pause button (motion longer than five seconds needs one) and stands still with reduced motion.
 */
import { useState, type ReactNode } from "react";

export function Marquee({ children, label }: { children: ReactNode; label: string }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="group relative">
      <div className="overflow-hidden" aria-label={label} role="region">
        <div
          className="marquee-track flex w-max motion-reduce:animate-none"
          style={{ animation: "marquee 55s linear infinite", animationPlayState: paused ? "paused" : undefined }}
        >
          <div className="flex shrink-0 items-center">{children}</div>
          <div className="flex shrink-0 items-center" aria-hidden>{children}</div>
        </div>
      </div>
      <button type="button" onClick={() => setPaused((p) => !p)} aria-pressed={paused} className="label mt-6 rounded-full px-4 py-2 text-lilac ring-1 ring-lilac/40 hover:text-ivory">
        {paused ? "Speel de namenrij af" : "Pauzeer de namenrij"}
      </button>
    </div>
  );
}
