import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

/**
 * "Alles komt samen": one gesture through the whole site. Every scene can be seen as the moment
 * (what guests experience) or behind the scenes (the choices FEMM makes). The chosen view is shared
 * between scenes and pages; everyone starts at the moment.
 */
export type View = "moment" | "regie";
type Ctx = { view: View; toggle: () => void };
const PerspectiveCtx = createContext<Ctx>({ view: "moment", toggle: () => {} });

export function PerspectiveProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<View>("moment");
  const toggle = useCallback(() => setView((v) => (v === "moment" ? "regie" : "moment")), []);
  return <PerspectiveCtx.Provider value={{ view, toggle }}>{children}</PerspectiveCtx.Provider>;
}
export const usePerspective = () => useContext(PerspectiveCtx);
