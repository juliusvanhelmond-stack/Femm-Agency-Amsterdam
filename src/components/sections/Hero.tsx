import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Img, src } from "../Img";
import { Arrow } from "../Reveal";
import { usePreferStill } from "../../lib/hooks";

/** One sfeerbeeld per kind of event FEMM organises. They fade into each other slowly. */
const slides = ["stage-yellow", "wedding-tables-lights", "conference-audience", "dinner-candles", "crowd-hearts"];
const HOLD = 5500; // ms per picture: calm enough to read the headline while the pictures change

/**
 * Homepage opening. The photography sets the mood; the text says plainly what FEMM does.
 * One small pause button (moving content longer than five seconds needs one). With reduced motion or
 * data saver it is one still picture.
 */
export function Hero() {
  const still = usePreferStill();
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [playing, setPlaying] = useState(true);
  const run = playing && !still;

  useEffect(() => {
    if (!run) return;
    const t = window.setTimeout(() => { setPrev(i); setI((i + 1) % slides.length); }, HOLD);
    return () => window.clearTimeout(t);
  }, [i, run]);

  // warm the next picture so a change never shows an empty frame
  useEffect(() => {
    if (!run) return;
    const img = new Image();
    img.src = src(slides[(i + 1) % slides.length], 1920);
  }, [i, run]);

  return (
    <section aria-labelledby="hero-title" className="dark relative h-[86svh] min-h-[560px] max-h-[880px] overflow-hidden">
      <div aria-hidden className="absolute inset-0">
        {slides.map((id, k) => (k === i || k === prev ? (
          <div key={id} className="absolute inset-0 transition-opacity duration-[1400ms] ease-out" style={{ opacity: k === i ? 1 : 0 }}>
            <Img id={id} alt="" priority={k === 0} sizes="100vw" className="absolute inset-0" />
          </div>
        ) : null))}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(10_0_38/0.78)_0%,rgb(10_0_38/0.45)_45%,rgb(10_0_38/0.1)_80%),linear-gradient(0deg,rgb(10_0_38/0.55)_0%,transparent_45%)]" />
      </div>

      <div className="wrap relative flex h-full flex-col justify-end pb-[clamp(40px,7vh,72px)] pt-28">
        <p className="eyebrow">Evenementenbureau in Amsterdam</p>
        <h1 id="hero-title" tabIndex={-1} className="h1 mt-3 max-w-[16ch] outline-none">Events die je voelt, tot in detail verzorgd.</h1>
        <p className="lead mt-5 max-w-[46ch] text-ivory/85">Festivals, bedrijfsevents, bruiloften en privéfeesten. Wij bedenken, organiseren en regelen alles, van het eerste idee tot de dag erna.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link to="/contact" className="btn btn-primary">Plan een kennismaking</Link>
          <Link to="/projecten" className="tlink">Bekijk projecten <Arrow /></Link>
        </div>
      </div>

      {!still ? (
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="absolute bottom-5 right-[var(--gutter)] grid h-9 w-9 place-items-center rounded-full bg-ink/40 text-ivory ring-1 ring-ivory/30 backdrop-blur-sm transition-colors hover:bg-ink/70"
          aria-label={playing ? "Pauzeer de wisselende foto’s" : "Speel de wisselende foto’s af"}
          aria-pressed={!playing}
        >
          {playing ? (
            <svg viewBox="0 0 18 18" className="h-3.5 w-3.5" aria-hidden><path d="M6 4v10M12 4v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          ) : (
            <svg viewBox="0 0 18 18" className="h-3.5 w-3.5" aria-hidden><path d="M6 4l8 5-8 5z" fill="currentColor" /></svg>
          )}
        </button>
      ) : null}
    </section>
  );
}
