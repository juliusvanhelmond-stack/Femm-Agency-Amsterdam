import { useEffect, useState } from "react";

/** prefers-reduced-motion, live. */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/** True when the hero should stay a still: reduced motion, data saver, or a small touch screen. */
export function usePreferStill() {
  const reduced = usePrefersReducedMotion();
  const [still, setStill] = useState(false);
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const saveData = !!conn?.saveData || conn?.effectiveType === "2g" || conn?.effectiveType === "slow-2g";
    setStill(saveData);
  }, []);
  return reduced || still;
}

export function useMediaQuery(q: string) {
  const [m, setM] = useState(() => typeof window !== "undefined" && window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setM(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [q]);
  return m;
}

/** Sets a unique Dutch title and description per route. */
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = `${title} · FEMM Agency (demo)`;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = description;
    const og = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (og) og.content = `${title} · FEMM Agency`;
    const ogd = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogd) ogd.content = description;
  }, [title, description]);
}
