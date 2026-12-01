import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { nav, site } from "../content/site";

export function Logo({ className = "" }: { className?: string }) {
  // The official FEMM logo, unchanged raster from femmagency.nl (white and lilac, made for a dark ground).
  return <img src="/media/femm-logo.webp" alt="FEMM Agency, Event management & marketing" width={348} height={109} className={`h-auto w-[128px] md:w-[144px] ${className}`} />;
}

/** A compact violet bar, as on femmagency.nl. Transparent only over the homepage photo, until you scroll. */
export function Header() {
  const { pathname } = useLocation();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const overHero = pathname === "/" && !solid;
  const links = nav.filter((n) => n.to !== "/contact");

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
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
    <header className={`dark fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${overHero ? "!bg-transparent" : "!bg-ink"}`}>
      <div className="wrap flex h-[68px] items-center justify-between md:h-[76px]">
        <Link to="/" aria-label="FEMM Agency, naar de homepage"><Logo /></Link>
        <nav aria-label="Hoofdmenu" className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {links.map((n) => (
              <li key={n.to}><NavLink to={n.to} className="navlink text-ivory">{n.label}</NavLink></li>
            ))}
          </ul>
          <Link to="/contact" className="btn btn-light !min-h-[40px] !px-4 !text-[14.5px]">Contact</Link>
        </nav>
        <button ref={btn} type="button" className="flex h-11 items-center gap-2.5 rounded-full px-4 text-[15px] font-medium text-ivory ring-1 ring-ivory/35 md:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}>
          <span aria-hidden className="flex w-4 flex-col gap-[4px]"><i className="h-px bg-current" /><i className="h-px bg-current" /></span>
          Menu
        </button>
      </div>
      {open ? (
        <div id="menu" ref={panel} role="dialog" aria-modal="true" aria-label="Menu" className="dark fixed inset-0 z-[60] flex flex-col md:hidden">
          <div className="wrap flex h-[68px] items-center justify-between">
            <Logo />
            <button type="button" className="flex h-11 items-center rounded-full px-4 text-[15px] font-medium ring-1 ring-ivory/35" onClick={() => setOpen(false)}>Sluiten</button>
          </div>
          <nav aria-label="Hoofdmenu mobiel" className="wrap flex flex-1 flex-col justify-between pb-10 pt-6">
            <ul className="divide-y divide-ivory/10 border-y border-ivory/10">
              {[{ label: "Home", to: "/" }, ...nav].map((n) => (
                <li key={n.to}><NavLink to={n.to} end={n.to === "/"} className="h3 block py-4 aria-[current=page]:text-lilac">{n.label}</NavLink></li>
              ))}
            </ul>
            <div className="space-y-4">
              <Link to="/contact" className="btn btn-light w-full">Plan een kennismaking</Link>
              <p className="small text-ivory/75"><a className="uline" href={site.phoneHref}>{site.phone}</a><br /><a className="uline" href={`mailto:${site.email}`}>{site.email}</a></p>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
