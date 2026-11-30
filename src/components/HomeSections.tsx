import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "motion/react";
import { Img } from "./Img";
import { Reveal } from "./Reveal";
import { SectionIntro } from "./SectionIntro";
import { services } from "../content/services";
import { phases, shownNames, site } from "../content/site";

/* ───────────── Intro: who FEMM is, in one calm block ───────────── */
export function Intro() {
  const facts = [
    { k: "Ruim 15 jaar", v: "ervaring in evenementenorganisatie" },
    { k: "Amsterdam", v: "creatief full-service evenementenbureau" },
    { k: "Van concept", v: "tot uitvoering en “the day after”" },
  ];
  return (
    <section aria-labelledby="intro-title" className="on-light section">
      <div className="wrap grid12 gap-y-14">
        <Reveal className="col-span-12 md:col-span-7">
          <p className="t-label text-[#6b5fa0]">FEMM Agency</p>
          <h2 id="intro-title" className="t-head mt-5 max-w-[20ch]">
            Publieksevenementen, bedrijfsfeesten, bruiloften en privéfeesten: wij bedenken, organiseren en verzorgen het.
          </h2>
        </Reveal>
        <ul className="col-span-12 grid gap-8 sm:grid-cols-3 md:col-span-12 md:mt-6">
          {facts.map((f, i) => (
            <Reveal as="li" key={f.k} delay={i * 0.06} className="border-t border-midnight/15 pt-5">
              <p className="font-display text-[clamp(26px,2.4vw,36px)] font-light">{f.k}</p>
              <p className="t-body mt-1 text-[#3a335a]">{f.v}</p>
            </Reveal>
          ))}
        </ul>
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
            <h2 id="spot-title" className="t-head">Dan gaat het licht aan.</h2>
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
          Dan gaat het licht aan.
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
        <SectionIntro
          id="exp-title"
          light
          label="Expertise"
          title="Vijf werelden, één bureau."
          lede="Kies wat je organiseert. Iedere dienst heeft een eigen pagina met wat we regelen."
        />

        <div className="grid12 mt-16 gap-y-12 md:mt-24">
          <div className="col-span-12 md:col-span-4 md:row-start-1 md:self-start md:sticky md:top-28">
            <div className="relative aspect-[4/5] w-full overflow-hidden max-md:hidden">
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
            <p className="t-small mt-3 max-md:hidden">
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
                  className="group grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 rounded-xl px-3 py-5 transition-colors duration-300 hover:bg-paper focus-visible:bg-paper md:-mx-3 md:grid-cols-[7.5rem_1fr_auto]"
                >
                  <span className="t-ui text-[#4a4366] md:pt-1">{x.kind}</span>
                  <span className="col-span-2 row-start-2 min-w-0 md:col-span-1 md:row-start-auto">
                    <span className="block font-display text-[clamp(26px,2.4vw,36px)] font-light leading-tight tracking-[-0.015em]">
                      {x.title}
                    </span>
                    <span className="t-body mt-1 block max-w-[46ch]">{x.summary}</span>
                  </span>
                  <span aria-hidden className="t-ui col-start-2 row-start-1 transition-transform duration-300 group-hover:translate-x-1 md:col-start-3">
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
        <svg aria-hidden className="pointer-events-none absolute bottom-0 left-[calc(var(--gutter)*0.35)] top-0 hidden w-[3px] md:block" viewBox="0 0 2 100" preserveAspectRatio="none">
          <path d="M 1 0 L 1 100" fill="none" stroke="var(--c-lilac)" strokeOpacity="0.2" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <path d="M 1 0 L 1 100" fill="none" stroke="var(--c-spot)" strokeWidth="2" vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray="1" style={{ strokeDashoffset: "calc(1 - var(--draw, 0))" }} />
        </svg>
        <div className="relative mb-16 md:pl-[calc(var(--gutter)*1.2)]">
          <p className="t-label text-spot">Werkwijze</p>
          <h2 id="process-title" className="t-head mt-5 max-w-[18ch]">Van eerste idee tot <em>the day after</em></h2>
        </div>
        <ol className="grid12 relative gap-y-12 md:gap-y-14 md:pl-[calc(var(--gutter)*1.2)]">
          {steps.map((s, i) => (
            <li key={s.line} className={`col-span-12 md:col-span-6 ${starts[i]} max-md:pl-[calc(6vw*var(--i))]`} style={{ ["--i" as string]: i }}>
              <Reveal delay={0.05}>
                <p className={`font-display text-[clamp(32px,4.6vw,76px)] font-light leading-none tracking-[-0.015em] ${i === 3 ? "text-spot" : ""}`}>
                  {i === 3 ? <>Tot en met <span lang="en">the day after</span>.</> : s.line}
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

/* ───────────── Names as one paragraph ───────────── */
export function NamesParagraph() {
  return (
    <section aria-labelledby="names-title" className="section bg-night">
      <div className="wrap">
        <Reveal>
          <p className="font-display text-[clamp(30px,4.6vw,72px)] font-light leading-[1.1] tracking-[-0.015em] text-lilac">
            <span id="names-title" className="text-ivory">Namen en plekken:</span>{" "}
            {shownNames.map((n, i) => (
              <span key={n.name} className="group inline">
                <span className="transition-colors duration-300 group-hover:text-ivory">{n.name}</span>
                {i < shownNames.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </Reveal>
        <Reveal delay={0.1} className="mt-10 max-w-[64ch]">
          <p className="t-body text-ivory">
            Deze namen en locaties toont femmagency.nl in het werk en netwerk van FEMM. De rol verschilt per naam:
            locatie, opdrachtgever, partner of productie. Die rol is per naam nog niet bevestigd, dus deze demo claimt
            hier geen projecten.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── About Mirjam: the ring motif as drop cap ───────────── */
export function AboutMirjam() {
  return (
    <section aria-labelledby="about-title" className="on-paper section">
      <div className="wrap grid12 gap-y-10">
        <Reveal className="col-span-12 md:col-span-5">
          <p className="t-label text-[#6b5fa0]">Over FEMM</p>
          <h2 id="about-title" className="t-head mt-5">Mirjam en haar netwerk</h2>
          <ul className="t-small mt-10 grid grid-cols-[auto_auto_1fr] gap-6">
            <li className="min-w-0"><span className="t-label block text-[#6b5fa0]">Plek</span><span className="mt-2 block">Amsterdam</span></li>
            <li><span className="t-label block text-[#6b5fa0]">Ervaring</span><span className="mt-2 block">Ruim 15 jaar</span></li>
            <li><span className="t-label block text-[#6b5fa0]">Direct</span><a className="link-under mt-2 block whitespace-nowrap" href={site.phoneHref}>{site.phone}</a></li>
          </ul>
        </Reveal>
        <div className="col-span-12 md:col-span-6 md:col-start-7">
          <Reveal>
            <p className="t-statement">
              Mirjam is het gezicht van FEMM Agency. In reviews noemen klanten en leveranciers steeds hetzelfde: rust
              onder druk, heldere communicatie en oog voor detail.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="t-body mt-6 text-[#3a335a]">
              Per opdracht stelt FEMM het team samen uit een netwerk van specialisten: locatie, catering, styling,
              techniek, crew en entertainment. Jij houdt één aanspreekpunt.
            </p>
          </Reveal>
          <Reveal delay={0.18} className="mt-10">
            <Link to="/over-femm" className="btn btn-ink">Maak kennis met FEMM <span className="btn-arrow" aria-hidden>→</span></Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Reviews: clearly reviews, with name, who they are and where they were posted ───────────── */
export function Reviews() {
  const list = [
    { text: "Wij hebben nooit een ‘dat kan niet’ gehoord. Met veel kunde en professionaliteit heeft ze alles op rolletjes laten draaien.", by: "Janneke & Boudewijn", role: "Bruidspaar", kind: "Bruiloft" },
    { text: "Van concept tot uitvoering – het was tot in de puntjes geregeld. In één woord fantastisch!", by: "Esther", role: "Eigenaar, Miss Elegance", kind: "Zakelijk jubileum" },
    { text: "Ondanks de uitdagende locatie en strakke planning bleef Mirjam altijd rustig, scherp en hield ze perfect het overzicht.", by: "Ruben", role: "Eigenaar, Entertainment Agency", kind: "Leverancier" },
  ];
  return (
    <section aria-labelledby="reviews-title" className="bg-midnight section text-ivory">
      <div className="wrap">
        <SectionIntro
          id="reviews-title"
          label="Reviews"
          title="Wat klanten over FEMM zeggen"
          lede="Letterlijke fragmenten uit reviews van bruidsparen, opdrachtgevers en leveranciers, zoals gepubliceerd op femmagency.nl."
        />
        <ul className="mt-16 grid gap-5 md:grid-cols-3">
          {list.map((r, i) => (
            <Reveal as="li" key={r.by} delay={i * 0.08}>
              <figure className="flex h-full flex-col rounded-[18px] bg-night p-8">
                <p className="t-label text-spot">Review · {r.kind}</p>
                <p aria-hidden className="mt-6 font-display text-[64px] leading-[0.5] text-spot">“</p>
                <blockquote className="mt-2 flex-1">
                  <p className="font-display text-[clamp(21px,1.7vw,25px)] font-light leading-[1.35]">{r.text}</p>
                </blockquote>
                <figcaption className="mt-8 border-t border-ivory/15 pt-5">
                  <span className="t-ui block font-semibold">{r.by}</span>
                  <span className="t-small block text-lilac">{r.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
        <p className="t-small mt-8 text-lilac">
          Meer reviews staan bij de cases en op <a className="link-under text-ivory" href="https://femmagency.nl/">femmagency.nl</a>.
        </p>
      </div>
    </section>
  );
}
