import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { nav, site } from "../content/site";

export function Logo({ className = "" }: { className?: string }) {
  // The official FEMM logo, unchanged raster from femmagency.nl.
  return <img src="/media/femm-logo.webp" alt="FEMM Agency, Event management & marketing" width={348} height={109} className={`h-auto w-[148px] md:w-[168px] ${className}`} />;
}

/** Transparent over the opening scene, a solid ink bar once you scroll. Accessible mobile dialog. */
export function Header() {
  const { pathname } = useLocation();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const overHero = pathname === "/" && !solid;

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const main = document.getElementById("main");
    const foot = document.querySelector("footer");
    document.body.style.overflow = "hidden";
    main?.setAttribute("inert", "");
    foot?.setAttribute("inert", "");
    panel.current?.querySelector<HTMLElement>("a, button")?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && panel.current) {
        const els = [...panel.current.querySelectorAll<HTMLElement>("a, button")];
        const a = els[0], z = els[els.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    document.addEventListener("keydown", key);
    const b = btn.current;
    return () => { document.body.style.overflow = ""; main?.removeAttribute("inert"); foot?.removeAttribute("inert"); document.removeEventListener("keydown", key); b?.focus(); };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter] duration-500 ${overHero ? "bg-transparent" : "bg-ink/95"}`}>
      <div className="wrap flex h-[76px] items-center justify-between md:h-[88px]">
        <Link to="/" aria-label="FEMM Agency, naar de homepage"><Logo /></Link>
        <nav aria-label="Hoofdmenu" className="hidden items-center gap-10 md:flex">
          <ul className="flex items-center gap-8">
            {nav.map((n) => (
              <li key={n.to}><NavLink to={n.to} className="label ulink py-1 text-ivory">{n.label}</NavLink></li>
            ))}
          </ul>
          <Link to="/contact" className="btn btn-gold !min-h-[46px] !px-6">Let’s meet</Link>
        </nav>
        <button ref={btn} type="button" className="label flex h-12 items-center gap-3 rounded-full px-4 text-ivory ring-1 ring-ivory/40 md:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}>
          <span aria-hidden className="flex w-5 flex-col gap-[5px]"><i className="h-px bg-current" /><i className="h-px bg-current" /></span>
          Menu
        </button>
      </div>
      {open ? (
        <div id="menu" ref={panel} role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[60] flex flex-col bg-ink md:hidden">
          <div className="wrap flex h-[76px] items-center justify-between">
            <Logo />
            <button type="button" className="label flex h-12 items-center rounded-full px-5 ring-1 ring-ivory/40" onClick={() => setOpen(false)}>Sluit</button>
          </div>
          <nav aria-label="Hoofdmenu mobiel" className="wrap flex flex-1 flex-col justify-between pb-10 pt-8">
            <ul className="space-y-1">
              {[{ label: "Home", to: "/" }, ...nav].map((n) => (
                <li key={n.to}><NavLink to={n.to} className="h-lg block py-1 aria-[current=page]:italic aria-[current=page]:text-gold">{n.label}</NavLink></li>
              ))}
            </ul>
            <div className="space-y-5">
              <Link to="/contact" className="btn btn-gold w-full justify-center">Let’s meet</Link>
              <p className="small text-lilac"><a className="uline" href={site.phoneHref}>{site.phone}</a><br /><a className="uline" href={`mailto:${site.email}`}>{site.email}</a></p>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
