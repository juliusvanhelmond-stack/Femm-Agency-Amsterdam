import { useLayoutEffect, useRef, useState } from "react";

/**
 * "Het licht gaat aan": on the first visit in a session the page opens dark and a point of light grows,
 * in the shape of the crown from the FEMM logo, until the whole screen is lit (0.75 s). It starts at once
 * and never waits for loading. Page changes do not use it (they get a soft fade instead).
 * Decorative (aria-hidden); skipped with prefers-reduced-motion.
 */
const CROWN = "M-44 34 L-50 -12 L-22 10 L0 -24 L22 10 L50 -12 L44 34 Z";
const BALLS: [number, number, number][] = [[-50, -22, 7], [0, -35, 8], [50, -22, 7]];
const KEY = "femm-crown-intro";

const playIntro = (() => {
  if (typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    if (sessionStorage.getItem(KEY)) return false;
    sessionStorage.setItem(KEY, "1");
  } catch {
    return false;
  }
  return true;
})();

const fullScale = (w: number, h: number) => Math.ceil((1.12 * (0.773 * w + 0.5 * h)) / 24);

export function CrownIntro() {
  const [on, setOn] = useState(playIntro);
  const hole = useRef<SVGGElement>(null);
  const edge = useRef<SVGGElement>(null);
  const w = typeof window !== "undefined" ? window.innerWidth : 1440;
  const h = typeof window !== "undefined" ? window.innerHeight : 900;

  useLayoutEffect(() => {
    if (!on) return;
    const kf = [{ transform: "scale(0)" }, { transform: `scale(${fullScale(w, h)})` }];
    const opts: KeyframeAnimationOptions = { duration: 750, delay: 120, easing: "cubic-bezier(.7,0,.84,0)", fill: "forwards" };
    const a = hole.current?.animate(kf, opts);
    edge.current?.animate(kf, opts);
    const done = () => setOn(false);
    if (a) a.finished.then(done, done); else done();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!on) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <svg width="100%" height="100%" className="block">
        <defs>
          <mask id="crown-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={w} height={h}>
            <rect width={w} height={h} fill="#fff" />
            <g transform={`translate(${w / 2} ${h / 2})`}>
              <g ref={hole} fill="#000" style={{ transformBox: "fill-box", transformOrigin: "center", transform: "scale(0)" }}>
                <path d={CROWN} />
                {BALLS.map(([cx, cy, r]) => <circle key={cx} cx={cx} cy={cy} r={r} />)}
              </g>
            </g>
          </mask>
        </defs>
        <rect width={w} height={h} fill="#0A0026" mask="url(#crown-mask)" />
        <g transform={`translate(${w / 2} ${h / 2})`}>
          <g ref={edge} fill="none" stroke="#A9A1C6" strokeOpacity="0.6" strokeWidth="1.5" style={{ transformBox: "fill-box", transformOrigin: "center", transform: "scale(0)" }}>
            <path d={CROWN} vectorEffect="non-scaling-stroke" />
            {BALLS.map(([cx, cy, r]) => <circle key={cx} cx={cx} cy={cy} r={r} vectorEffect="non-scaling-stroke" />)}
          </g>
        </g>
      </svg>
    </div>
  );
}
