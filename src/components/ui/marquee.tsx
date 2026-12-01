/**
 * A slow, even band of names. Pauses on hover and focus, has a small pause button (moving content longer
 * than five seconds needs one) and stands still with reduced motion.
 */
import { useState, type ReactNode } from "react";

export function Marquee({ children, label }: { children: ReactNode; label: string }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="group relative">
      <div className="marquee-mask overflow-hidden" aria-label={label} role="region">
        <div
          className="marquee-track flex w-max motion-reduce:animate-none"
          style={{ animation: "marquee 70s linear infinite", animationPlayState: paused ? "paused" : undefined }}
        >
          <div className="flex shrink-0 items-center">{children}</div>
          <div className="flex shrink-0 items-center" aria-hidden>{children}</div>
        </div>
      </div>
      <div className="mt-6 flex justify-center">
        <button type="button" onClick={() => setPaused((p) => !p)} aria-pressed={paused} className="small rounded-full px-3 py-1.5 text-ink/60 underline-offset-4 hover:text-ink hover:underline">
          {paused ? "Afspelen" : "Pauzeren"}
        </button>
      </div>
    </div>
  );
}
