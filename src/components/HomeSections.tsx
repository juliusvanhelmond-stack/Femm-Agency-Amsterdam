import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "motion/react";
import { Img } from "./Img";
import { Reveal } from "./Reveal";
import { Rings } from "./Rings";
import { media } from "../content/media";
import { services } from "../content/services";
import { phases, shownNames, site } from "../content/site";

/* ───────────── Intro: a statement with the pictures inside the line ───────────── */
function Thumb({ id }: { id: string }) {
  const m = media[id];
  return (
    <span className="inline-frame" aria-hidden>
      <img src={`/media/${id}-640.webp`} alt="" width={m.w} height={m.h} loading="lazy" />
    </span>
  );
}

export function Intro() {
  return (
    <section aria-label="Wat FEMM doet" className="on-light section">
      <div className="wrap">
        <Reveal>
          <p className="mx-auto max-w-[30ch] text-center font-text text-[clamp(23px,2.5vw,36px)] leading-[1.2] tracking-[-0.01em] max-md:text-left md:max-w-[40ch]">
            Een festival <Thumb id="crowd-hearts" />, een bruiloft <Thumb id="wedding-tables-lights" /> of een
            jubileum <Thumb id="gala-dinner" />: wij bedenken het, regelen het en blijven tot{" "}
            <span lang="en">the day after</span>.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="mx-auto mt-14 flex max-w-[60ch] flex-col items-center gap-2 text-center max-md:items-start max-md:text-left">
          <p className="t-body">
            {site.experience}: publieksevenementen, bedrijfsevenementen, bruiloften en privé-evenementen, met
            marketing en communicatie in huis.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── Signature: backstage to spotlight ─────────────
   A circle of light (the FEMM ring) opens from a dark, empty venue onto a full room.
   Progress is read once per animation frame and written to CSS variables; only clip-path,
   transform and opacity change. No scroll-jacking: the page scrolls natively past a sticky stage. */
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));

export function Spotlight() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    let raf = 0;
    let visible = false;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = clamp01(-r.top / Math.max(1, el.offsetHeight - window.innerHeight));
      const k = seg(p, 0.06, 0.72);
      const eased = k * k * (3 - 2 * k);
      const rPct = 6 + eased * 118;
      // CSS circle() percentages resolve against sqrt((w² + h²) / 2); keep the drawn ring on the edge of the light.
      const ref = Math.sqrt((window.innerWidth ** 2 + window.innerHeight ** 2) / 2);
      el.style.setProperty("--r", `${rPct.toFixed(2)}%`);
      el.style.setProperty("--ring", ((2 * rPct * ref) / 100 / 200).toFixed(3));
      el.style.setProperty("--ring-o", (1 - seg(p, 0.45, 0.72)).toFixed(3));
      el.style.setProperty("--bg-s", (1.08 - p * 0.08).toFixed(3));
      el.style.setProperty("--fg-s", (1.14 - eased * 0.14).toFixed(3));
      el.style.setProperty("--l1", (1 - seg(p, 0.08, 0.3)).toFixed(3));
      el.style.setProperty("--l2", seg(p, 0.5, 0.72).toFixed(3));
    };
    const onScroll = () => { if (visible && !raf) raf = requestAnimationFrame(update); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) update(); });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [reduced]);

  if (reduced) {
    return (
      <section aria-labelledby="spot-title" className="relative bg-midnight">
        <div className="relative h-[80svh] overflow-hidden">
          <Img id="gala-dinner" sizes="100vw" className="absolute inset-0" />
          <div className="absolute inset-0 bg-midnight/55" />
          <div className="wrap relative flex h-full flex-col justify-end gap-3 pb-12">
            <p className="t-head text-lilac">Eerst backstage.</p>
            <h2 id="spot-title" className="t-head">Dan gaat het <em>licht aan.</em></h2>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} aria-labelledby="spot-title" className="spot relative h-[220svh] bg-midnight">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0 will-change-transform" style={{ transform: "scale(var(--bg-s, 1.08))" }}>
          <Img id="olofskapel-interior" sizes="100vw" className="absolute inset-0" imgClassName="media-cover grayscale" alt="" />
          <div className="absolute inset-0 bg-midnight/75" />
        </div>
        <div className="absolute inset-0" style={{ clipPath: "circle(var(--r, 6%) at 50% 50%)" }}>
          <div className="absolute inset-0 will-change-transform" style={{ transform: "scale(var(--fg-s, 1.14))" }}>
            <Img id="gala-dinner" sizes="100vw" className="absolute inset-0" />
          </div>
          <div className="absolute inset-0 bg-midnight/30" />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[200px] w-[200px] rounded-full border-2 border-spot"
          style={{ transform: "translate(-50%, -50%) scale(var(--ring, 0.8))", opacity: "var(--ring-o, 1)" }}
        />
        <p className="t-head wrap absolute inset-x-0 top-[16svh] text-lilac" style={{ opacity: "var(--l1, 1)" }}>
          Eerst backstage.
        </p>
        <h2 id="spot-title" className="t-head wrap absolute inset-x-0 bottom-[10svh] max-w-[14ch]" style={{ opacity: "var(--l2, 0)", transform: "translateY(calc((1 - var(--l2, 0)) * 32px))" }}>
          Dan gaat het <em>licht aan.</em>
        </h2>
      </div>
    </section>
  );
}

/* ───────────── Expertise: five worlds, a statement and a table pushed right ───────────── */
export function ExpertiseList() {
  const [active, setActive] = useState(0);
  const s = services[active];
  return (
    <section aria-labelledby="exp-title" className="on-light section">
      <div className="wrap">
        <Reveal>
          <p className="t-caps mb-5 md:pl-[3vw]">What we do</p>
          <h2 id="exp-title" className="t-head max-w-[16ch] md:pl-[3vw]">
            Vijf werelden, <em>één bureau.</em>
          </h2>
        </Reveal>

        <div className="grid12 mt-16 gap-y-12 md:mt-24">
          <div className="col-span-12 md:col-span-5 md:row-start-1 md:self-end">
            <div className="relative aspect-[4/5] w-full overflow-hidden max-md:ml-auto max-md:w-[72%]">
              {services.map((x, i) => (
                <div
                  key={x.slug}
                  aria-hidden={i !== active}
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{ opacity: i === active ? 1 : 0 }}
                >
                  <Img id={x.image} sizes="(min-width: 768px) 40vw, 72vw" className="absolute inset-0" />
                </div>
              ))}
            </div>
            <p className="t-small mt-3 max-md:ml-auto max-md:w-[72%]">
              {s.title}. Sfeerbeeld, geen FEMM-project.
            </p>
          </div>

          <ul className="col-span-12 md:col-span-6 md:col-start-7 md:row-start-1">
            {services.map((x, i) => (
              <li key={x.slug} className={i === 2 ? "mt-0" : ""}>
                <Link
                  to={`/expertise/${x.slug}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 rounded-xl px-3 py-5 transition-colors duration-300 hover:bg-paper focus-visible:bg-paper lg:-mx-3 lg:grid-cols-[7.5rem_1fr_auto]"
                >
                  <span className="t-ui text-[#4a4366] lg:pt-1">{x.kind}</span>
                  <span className="col-span-2 row-start-2 min-w-0 lg:col-span-1 lg:row-start-auto">
                    <span className="block hyphens-auto break-words font-display text-[clamp(24px,2.4vw,36px)] font-normal leading-tight tracking-[-0.01em]">
                      {x.title}
                    </span>
                    <span className="t-body mt-1 block max-w-[46ch]">{x.summary}</span>
                  </span>
                  <span aria-hidden className="t-ui col-start-2 row-start-1 transition-transform duration-300 group-hover:translate-x-1 lg:col-start-3">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Werkwijze: three lines that step across, with a light line drawn on scroll ───────────── */
export function ProcessStair({ withLink = true }: { withLink?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp01((vh * 0.8 - r.top) / (r.height + vh * 0.2));
      el.style.setProperty("--draw", p.toFixed(3));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  const steps = [...phases.map((p) => ({ line: p.line, text: p.short })), { line: "Tot en met the day after.", text: "Nazorg hoort erbij: evaluatie, afronding met leveranciers en de laatste details, ook na het feest." }];
  const starts = ["md:col-start-1", "md:col-start-3", "md:col-start-5", "md:col-start-7"];
  return (
    <section aria-labelledby="process-title" className="section relative overflow-hidden bg-midnight">
      <div ref={ref} className="wrap relative">
        {/* a thin line of light down the margin, drawn as you read */}
        <svg aria-hidden className="pointer-events-none absolute bottom-0 left-[calc(var(--gutter)*0.35)] top-0 hidden w-[3px] md:block" viewBox="0 0 2 100" preserveAspectRatio="none">
          <path d="M 1 0 L 1 100" fill="none" stroke="var(--c-lilac)" strokeOpacity="0.25" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <path
            d="M 1 0 L 1 100"
            fill="none"
            stroke="var(--c-spot)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            strokeDasharray="1"
            style={{ strokeDashoffset: "calc(1 - var(--draw, 0))" }}
          />
        </svg>
        <h2 id="process-title" className="sr-only">Werkwijze: Inspiratie, Creatie, Organisatie</h2>
        <p className="t-caps relative mb-14 text-lilac">How we work</p>
        <ol className="grid12 relative gap-y-12 md:gap-y-14 md:pl-[calc(var(--gutter)*1.2)]">
          {steps.map((s, i) => (
            <li key={s.line} className={`col-span-12 md:col-span-6 ${starts[i]} max-md:pl-[calc(6vw*var(--i))]`} style={{ ["--i" as string]: i }}>
              <Reveal delay={0.05}>
                <p className={`font-display text-[clamp(32px,4.6vw,76px)] font-normal leading-none tracking-[-0.01em] ${i === 3 ? "text-spot" : ""}`}>
                  {i === 3 ? <>Tot en met <em className="t-grace" lang="en">the day after.</em></> : s.line}
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="t-body mt-3 max-w-[38ch] text-ivory">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        {withLink ? (
          <Reveal className="relative mt-16 md:ml-[58%]">
            <Link to="/over-femm#werkwijze" className="btn btn-quiet">
              Zo werken we <span className="btn-arrow" aria-hidden>→</span>
            </Link>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

/* ───────────── Samenwerkingen: the logo wall from femmagency.nl ───────────── */
export function NamesParagraph() {
  return (
    <section aria-labelledby="names-title" className="section bg-night">
      <div className="wrap">
        <div className="grid12 gap-y-6">
          <div className="col-span-12 md:col-span-5">
            <p className="t-caps text-lilac">Samenwerkingen</p>
            <h2 id="names-title" className="t-head mt-5">
              Namen en plekken <em>waar FEMM thuis is.</em>
            </h2>
          </div>
          <Reveal delay={0.08} className="col-span-12 md:col-span-5 md:col-start-8 md:self-end">
            <p className="t-body text-ivory">
              Logo’s en locaties zoals femmagency.nl ze toont. De rol verschilt per naam: locatie, opdrachtgever,
              partner of productie, en is per naam nog niet bevestigd. Deze demo claimt hier dus geen projecten.
            </p>
          </Reveal>
        </div>
        <ul className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 md:mt-20 md:gap-4 lg:grid-cols-5">
          {shownNames.map((n, i) => (
            <Reveal as="li" key={n.name} delay={(i % 5) * 0.05}>
              <div
                className="group flex aspect-[3/2] items-center justify-center overflow-hidden rounded-[18px] p-[12%] transition-transform duration-500 hover:-translate-y-1"
                style={{ background: n.logo ? n.bg : "var(--c-midnight)" }}
              >
                {n.logo ? (
                  <img src={n.logo} alt={n.name} loading="lazy" className="max-h-full w-auto max-w-full object-contain" />
                ) : (
                  <span className="t-ornament text-center text-[clamp(14px,1.25vw,19px)] leading-snug text-lilac transition-colors duration-300 group-hover:text-ivory">
                    {n.name}
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────── About Mirjam: the ring motif as drop cap ───────────── */
export function AboutMirjam() {
  return (
    <section aria-labelledby="about-title" className="on-light section">
      <div className="wrap grid12 gap-y-10">
        <h2 id="about-title" className="sr-only">Over Mirjam en FEMM Agency</h2>
        <ul className="t-small col-span-12 flex gap-8 md:col-span-2 md:flex-col md:gap-5">
          <li><span className="block font-semibold">Plek</span>Amsterdam</li>
          <li><span className="block font-semibold">Ervaring</span>Ruim 15 jaar in events</li>
          <li><span className="block font-semibold">Direct</span><a className="link-under" href={site.phoneHref}>{site.phone}</a></li>
        </ul>
        <div className="col-span-12 md:col-span-9 md:col-start-4">
          <Reveal>
            <p className="font-text text-[clamp(22px,2.3vw,34px)] leading-[1.22] tracking-[-0.01em]">
              <span className="float-left mr-[0.5em] mt-[0.18em] grid aspect-square w-[3.6em] place-items-center bg-midnight text-lilac max-md:w-[4.4em]">
                <Rings className="w-[74%]" />
              </span>
              <strong className="font-semibold">Mirjam</strong> is het gezicht van FEMM Agency. In reviews noemen
              klanten en leveranciers steeds hetzelfde: rust onder druk, heldere communicatie en oog voor detail.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-[1.2em] font-text text-[clamp(22px,2.3vw,34px)] leading-[1.22] tracking-[-0.01em] text-[#3a335a]">
              Per opdracht stelt FEMM het team samen uit een netwerk van specialisten, van catering tot techniek.
              Eén aanspreekpunt, het juiste team.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10">
            <Link to="/over-femm" className="btn btn-ink">
              Maak kennis met FEMM <span className="btn-arrow" aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────── One quotation spread edge to edge ───────────── */
export function QuoteSpread() {
  const lines = [["“…nooit", "een", "‘dat"], ["kan", "niet’", "gehoord.”"]];
  const block = (
    <div aria-hidden className="t-grace text-[clamp(42px,9.6vw,156px)] leading-[0.95]">
      {lines.map((l, i) => (
        <Reveal key={i} delay={i * 0.08} className="flex justify-between gap-4 [&:not(:first-child)]:mt-[0.25em]">
          {l.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </Reveal>
      ))}
    </div>
  );
  return (
    <section aria-label="Uit een review" className="section bg-mauve text-midnight">
      <figure className="wrap">
        <blockquote>
          <p className="sr-only">…nooit een ‘dat kan niet’ gehoord.</p>
          {block}
        </blockquote>
        <figcaption className="t-ui mt-14 flex flex-col gap-1 md:flex-row md:justify-between">
          <span>Janneke & Boudewijn</span>
          <span className="md:text-center">Bruidspaar, 300 gasten overdag en 200 in de avond</span>
          <span className="md:text-right">Olofs Kapel en Het Scheepvaartmuseum</span>
        </figcaption>
      </figure>
    </section>
  );
}
