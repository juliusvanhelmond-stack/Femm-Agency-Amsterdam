import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

/**
 * "Het licht gaat aan": the FEMM crown as a window of light.
 * - First visit in a session: the page opens dark and a point of light grows, in the shape of the crown
 *   from the logo, until the whole screen is lit (0.75 s; starts at once, never waits for loading).
 * - Internal links: the crown closes to the centre (0.45 s), the route changes and scrolls to the top
 *   while the screen is dark, and the crown opens again (0.45 s).
 * - Modifier clicks, new tabs, downloads, other sites, same-page links and back/forward are left alone.
 * - With prefers-reduced-motion there is no intro and pages change directly.
 * The overlay is decorative (aria-hidden); after a page change focus goes to the new page's h1.
 */

// Simplified crown after the logo: three points with balls, flat base. About 114 x 77 units around 0,0.
const CROWN = "M-44 34 L-50 -12 L-22 10 L0 -24 L22 10 L50 -12 L44 34 Z";
const BALLS: [number, number, number][] = [[-50, -22, 7], [0, -35, 8], [50, -22, 7]];
const OPEN_EASE = "cubic-bezier(.7,0,.84,0)";
const CLOSE_EASE = "cubic-bezier(.16,1,.3,1)";
const KEY = "femm-crown-intro";

/** The current page's heading. While a lazy page loads React keeps the old page mounted but hidden, so only a visible h1 counts. */
const pageHeading = () => [...document.querySelectorAll<HTMLElement>("main h1")].find((h) => h.getClientRects().length > 0) ?? null;

const reducedNow = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Played once per browser session, decided before the first paint. */
const playIntro = (() => {
  if (typeof window === "undefined" || reducedNow()) return false;
  try {
    if (sessionStorage.getItem(KEY)) return false;
    sessionStorage.setItem(KEY, "1");
  } catch {
    return false;
  }
  return true;
})();

/** Scale at which the crown's inner notches clear every corner of the screen. */
const fullScale = (w: number, h: number) => Math.ceil((1.12 * (0.773 * w + 0.5 * h)) / 24);

type Phase = "idle" | "intro" | "closing" | "dark" | "opening";

function Crown() {
  return (
    <>
      <path d={CROWN} />
      {BALLS.map(([cx, cy, r]) => <circle key={cx} cx={cx} cy={cy} r={r} />)}
    </>
  );
}

export function CrownTransition() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [phase, setPhase] = useState<Phase>(playIntro ? "intro" : "idle");
  const [size, setSize] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  const hole = useRef<SVGGElement>(null);
  const edge = useRef<SVGGElement>(null);
  const busy = useRef(false);

  const run = (from: number, to: number, duration: number, easing: string) => {
    const kf = [{ transform: `scale(${from})` }, { transform: `scale(${to})` }];
    const opts: KeyframeAnimationOptions = { duration, easing, fill: "forwards" };
    const a = hole.current?.animate(kf, opts);
    edge.current?.animate(kf, opts);
    return a ? a.finished.then(() => undefined, () => undefined) : Promise.resolve();
  };

  useEffect(() => {
    const on = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);

  // first visit: open from a point of light
  useLayoutEffect(() => {
    if (phase !== "intro") return;
    run(0, fullScale(window.innerWidth, window.innerHeight), 750, OPEN_EASE).then(() => setPhase("idle"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // internal links: close, change page while dark, open
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || /\.[a-z0-9]+$/i.test(url.pathname)) return;
      if (url.pathname === location.pathname && url.search === location.search) return; // same page, e.g. #briefing
      if (reducedNow()) return; // router navigates directly
      e.preventDefault();
      if (busy.current) return;
      busy.current = true;
      const to = url.pathname + url.search + url.hash;
      const s = fullScale(window.innerWidth, window.innerHeight);
      setPhase("closing");
      requestAnimationFrame(async () => {
        await run(s, 0, 450, CLOSE_EASE);
        setPhase("dark");
        const old = pageHeading();
        navigate(to);
        await waitForPage(old);
        if (!url.hash) window.scrollTo(0, 0);
        setPhase("opening");
        await run(0, s, 450, OPEN_EASE);
        setPhase("idle");
        busy.current = false;
      });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [navigate]);

  // after every page change, hand focus to the new page's heading (keyboard and screen reader users)
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (location.hash) return;
    let tries = 0;
    const focus = () => {
      const h = pageHeading();
      if (!h) { if (tries++ < 80) setTimeout(focus, 50); return; }
      if (!h.hasAttribute("tabindex")) h.setAttribute("tabindex", "-1");
      h.style.outline = "none";
      h.focus({ preventScroll: true });
    };
    focus();
  }, [pathname]);

  if (phase === "idle") return null;
  const { w, h } = size;
  const start = phase === "intro" || phase === "dark" || phase === "opening" ? 0 : fullScale(w, h);
  return (
    <div aria-hidden="true" className="fixed inset-0 z-[90]" style={{ pointerEvents: phase === "intro" || phase === "opening" ? "none" : "auto" }}>
      <svg width="100%" height="100%" className="block">
        <defs>
          <mask id="crown-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={w} height={h}>
            <rect width={w} height={h} fill="#fff" />
            <g transform={`translate(${w / 2} ${h / 2})`}>
              <g ref={hole} fill="#000" style={{ transformBox: "fill-box", transformOrigin: "center", transform: `scale(${start})` }}>
                <Crown />
              </g>
            </g>
          </mask>
        </defs>
        <rect width={w} height={h} fill="#0A0026" mask="url(#crown-mask)" />
        <g transform={`translate(${w / 2} ${h / 2})`}>
          <g ref={edge} fill="none" stroke="#D2B57E" strokeOpacity="0.55" strokeWidth="1.5" vectorEffect="non-scaling-stroke" style={{ transformBox: "fill-box", transformOrigin: "center", transform: `scale(${start})` }}>
            <path d={CROWN} vectorEffect="non-scaling-stroke" />
            {BALLS.map(([cx, cy, r]) => <circle key={cx} cx={cx} cy={cy} r={r} vectorEffect="non-scaling-stroke" />)}
          </g>
        </g>
      </svg>
    </div>
  );
}

/** Wait until the new route has rendered its heading (lazy pages load behind the dark screen), max 1.2 s. */
function waitForPage(old: Element | null) {
  return new Promise<void>((resolve) => {
    const t0 = performance.now();
    const check = () => {
      const h = pageHeading();
      const ready = h && h !== old && !document.querySelector("main [data-route-loading]");
      if (ready || performance.now() - t0 > 1200) requestAnimationFrame(() => resolve());
      else requestAnimationFrame(check);
    };
    requestAnimationFrame(check);
  });
}
