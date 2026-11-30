import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { CrownTransition } from "./components/CrownTransition";
import Home from "./pages/Home";
const pages = {
  work: () => import("./pages/WorkPage"),
  case: () => import("./pages/CasePage"),
  expertise: () => import("./pages/ExpertisePage"),
  service: () => import("./pages/ServicePage"),
  about: () => import("./pages/AboutPage"),
  contact: () => import("./pages/ContactPage"),
  credits: () => import("./pages/CreditsPage"),
  notFound: () => import("./pages/NotFound"),
};
const WorkPage = lazy(pages.work);
const CasePage = lazy(pages.case);
const ExpertisePage = lazy(pages.expertise);
const ServicePage = lazy(pages.service);
const AboutPage = lazy(pages.about);
const ContactPage = lazy(pages.contact);
const CreditsPage = lazy(pages.credits);
const NotFound = lazy(pages.notFound);

/** Once the first page has settled, fetch the other pages' code so a page change never waits on the network. */
function PrefetchPages() {
  useEffect(() => {
    const go = () => Object.values(pages).forEach((load) => load().catch(() => undefined));
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(go, { timeout: 4000 });
    else setTimeout(go, 2500);
  }, []);
  return null;
}

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { requestAnimationFrame(() => el.scrollIntoView({ block: "start" })); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <a href="#main" className="skip">Ga naar de inhoud</a>
      <ScrollManager />
      <CrownTransition />
      <PrefetchPages />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<div data-route-loading className="min-h-[100svh] bg-ink" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/werk" element={<WorkPage />} />
          <Route path="/werk/:slug" element={<CasePage />} />
          <Route path="/expertise" element={<ExpertisePage />} />
          <Route path="/expertise/:slug" element={<ServicePage />} />
          <Route path="/over-femm" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/beeldverantwoording" element={<CreditsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
