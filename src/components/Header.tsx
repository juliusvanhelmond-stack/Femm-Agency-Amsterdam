import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { nav, site } from "../content/site";
import { AnimatePresence, motion } from "motion/react";
import { useDay } from "./day/DayClock";

export function Logo({ className = "" }: { className?: string }) {
  // Official FEMM logo, untouched raster from femmagency.nl (white + lilac on transparent).
  return (
    <img
      src="/media/femm-logo.webp"
      alt="FEMM Agency, Event management & marketing"
      width={348}
      height={109}
      className={`h-auto w-[150px] md:w-[172px] ${className}`}
    />
  );
}

export function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const { current } = useDay();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Mobile dialog: lock scroll, trap focus, close on Escape, return focus to the button.
  useEffect(() => {
    if (!open) return;
    const main = document.getElementById("main");
    const footer = document.querySelector("footer");
    document.body.style.overflow = "hidden";
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    const first = panel.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && panel.current) {
        const els = [...panel.current.querySelectorAll<HTMLElement>("a, button")];
        const a = els[0];
        const z = els[els.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    const btn = menuBtn.current;
    return () => {
      document.body.style.overflow = "";
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      document.removeEventListener("keydown", onKey);
      btn?.focus();
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 bg-midnight transition-shadow duration-300 ${scrolled ? "shadow-[0_1px_0_rgb(var(--rgb-lilac)/0.15)]" : ""}`}
    >
      <div className="wrap flex h-[72px] items-center justify-between gap-6 md:h-[84px]">
        <Link to="/" aria-label="FEMM Agency, naar de homepage" className="shrink-0">
          <Logo />
        </Link>

        {/* the clock of the day, on the homepage */}
        <div aria-live="polite" className="pointer-events-none mr-auto hidden min-w-0 items-baseline gap-3 overflow-hidden pl-4 lg:flex xl:pl-10">
          <AnimatePresence mode="wait">
            {current ? (
              <motion.p
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex items-baseline gap-3 whitespace-nowrap"
              >
                <span className="t-grace text-[24px] leading-none text-spot">{current.time}</span>
                <span className="t-caps text-lilac">{current.label}</span>
              </motion.p>
            ) : null}
          </AnimatePresence>
        </div>
        <nav aria-label="Hoofdmenu" className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {nav.slice(0, 3).map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} className="t-caps link-line py-2">
                  {n.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to="/contact" className="t-caps link-line py-2">
                Contact
              </NavLink>
            </li>
          </ul>
          <Link to="/contact#briefing" className="btn btn-spot">
            Let’s meet
          </Link>
        </nav>
        {current ? (
          <p aria-hidden className="t-grace ml-auto mr-2 hidden whitespace-nowrap text-[19px] text-spot min-[400px]:block md:hidden">{current.time}</p>
        ) : null}

        <button
          ref={menuBtn}
          type="button"
          className="btn btn-quiet -mr-2 px-4 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(true)}
        >
          <Menu aria-hidden size={20} />
          <span>Menu</span>
        </button>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[60] flex flex-col bg-midnight md:hidden"
          style={{ overscrollBehavior: "contain" }}
        >
          <div className="wrap flex h-[72px] items-center justify-between">
            <Logo />
            <button type="button" className="btn btn-quiet -mr-2 px-4" onClick={() => setOpen(false)}>
              <X aria-hidden size={20} />
              <span>Sluit</span>
            </button>
          </div>
          <nav aria-label="Hoofdmenu mobiel" className="wrap flex flex-1 flex-col justify-between pb-8 pt-6">
            <ul className="space-y-2">
              {nav.map((n) => (
                <li key={n.to}>
                  <NavLink to={n.to} className="t-head block py-1 aria-[current=page]:text-spot">
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="space-y-5">
              <Link to="/contact#briefing" className="btn btn-spot w-full justify-center">
                Let’s meet
              </Link>
              <p className="t-small text-lilac">
                <a className="link-under" href={site.phoneHref}>{site.phone}</a>
                <br />
                <a className="link-under" href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
