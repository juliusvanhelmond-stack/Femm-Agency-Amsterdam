import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export const Arrow = () => (
  <svg viewBox="0 0 18 18" fill="none" aria-hidden>
    <path d="M3 9h12M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Quiet text link with a small arrow: the default secondary call to action. */
export function TextLink({ to, href, children, className = "" }: { to?: string; href?: string; children: ReactNode; className?: string }) {
  const cls = `tlink ${className}`;
  if (href) return <a href={href} className={cls}>{children} <Arrow /></a>;
  return <Link to={to ?? "/"} className={cls}>{children} <Arrow /></Link>;
}

/** Section heading block: one small eyebrow, one heading, optional intro. Consistent everywhere. */
export function SectionHead({ eyebrow, title, intro, id, action, className = "" }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; id?: string; action?: ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col gap-6 md:flex-row md:justify-between ${action ? "md:items-end" : "md:items-start"} ${className}`}>
      <div className="max-w-[40rem]">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 id={id} className={`h2 ${eyebrow ? "mt-3" : ""}`}>{title}</h2>
        {intro ? <p className="body mt-4 opacity-80">{intro}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
