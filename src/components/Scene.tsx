import { useId, type ReactNode } from "react";
import { usePerspective } from "../lib/perspective";

/**
 * The recurring switch. Same place, same label pair, in every scene. aria-pressed tells assistive
 * technology which view is active; the label always says what the next press does.
 */
export function PerspectiveButton({ controls, className = "" }: { controls: string; className?: string }) {
  const { view, toggle } = usePerspective();
  const behind = view === "regie";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={behind}
      aria-controls={controls}
      className={`persp-btn ${className}`}
    >
      <span aria-hidden className="persp-dot" data-on={behind} />
      {behind ? "Terug naar het moment" : "Kijk achter de schermen"}
    </button>
  );
}

/**
 * A scene frame: the moment and the production detail share one frame with a fixed aspect ratio,
 * so the heading, the frame and the scroll position never move. The regie layer opens like a curtain
 * on desktop, cross-fades on phones and switches instantly with reduced motion (see .curtain in CSS).
 * Both captions sit in the same grid cell, so the caption area keeps the height of the longer one.
 */
export function SceneFrame({
  moment,
  regie,
  momentCaption,
  regieText,
  ratio = "aspect-[16/10]",
  className = "",
  buttonClassName = "",
  dark = true,
}: {
  moment: ReactNode;
  regie: ReactNode;
  momentCaption?: ReactNode;
  regieText: ReactNode;
  ratio?: string;
  className?: string;
  buttonClassName?: string;
  dark?: boolean;
}) {
  const { view } = usePerspective();
  const id = useId();
  const behind = view === "regie";
  return (
    <div className={className}>
      <div className={`mb-4 flex ${buttonClassName}`}>
        <PerspectiveButton controls={id} className={dark ? "" : "persp-btn-light"} />
      </div>
      <div id={id} className={`relative overflow-hidden bg-night ${ratio}`} data-view={view}>
        <div className="absolute inset-0" aria-hidden={behind}>{moment}</div>
        <div className="curtain absolute inset-0" data-open={behind} aria-hidden={!behind}>
          {regie}
        </div>
      </div>
      <div className="scene-caption mt-4 grid" aria-live="polite">
        <div className="col-start-1 row-start-1 transition-opacity duration-300" style={{ opacity: behind ? 0 : 1 }} aria-hidden={behind}>
          {momentCaption}
        </div>
        <div className="col-start-1 row-start-1 transition-opacity duration-300" style={{ opacity: behind ? 1 : 0 }} aria-hidden={!behind}>
          <p className={`t-body max-w-[60ch] ${dark ? "text-ivory" : "text-ink"}`}>
            <span className={`t-caps mr-3 ${dark ? "text-spot" : "text-violet"}`}>Regie</span>
            {regieText}
          </p>
        </div>
      </div>
    </div>
  );
}

/** A typographic scene for when no permitted photograph exists: only confirmed facts, set large. */
export function TypeScene({ kicker, lines, tone = "ink", foot }: { kicker?: string; lines: ReactNode[]; tone?: "ink" | "ivory" | "mauve" | "spot"; foot?: ReactNode }) {
  const bg = { ink: "bg-midnight text-ivory", ivory: "bg-ivory text-ink", mauve: "bg-mauve text-midnight", spot: "bg-spot text-midnight" }[tone];
  return (
    <div className={`absolute inset-0 flex flex-col justify-between p-[6%] ${bg}`}>
      {kicker ? <p className="t-caps opacity-80">{kicker}</p> : <span />}
      <div className="font-display text-[clamp(22px,3.3vw,54px)] font-medium leading-[1.04] tracking-[-0.02em]">
        {lines.map((l, i) => <p key={i}>{l}</p>)}
      </div>
      {foot ? <div className="t-small opacity-85">{foot}</div> : <span />}
    </div>
  );
}
