/** The three linked rings of the FEMM crown, drawn as a flat motif (not a replacement for the logo). */
export function Rings({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 120 52" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <g fill="none" stroke="currentColor" strokeWidth="7">
        <circle cx="26" cy="28" r="20" />
        <circle cx="60" cy="28" r="20" />
        <circle cx="94" cy="28" r="20" />
      </g>
    </svg>
  );
}
