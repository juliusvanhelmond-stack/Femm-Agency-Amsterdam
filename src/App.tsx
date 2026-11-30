import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { CrownTransition } from "./components/CrownTransition";
import Home from "./pages/Home";
const WorkPage = lazy(() => import("./pages/WorkPage"));
const CasePage = lazy(() => import("./pages/CasePage"));
const ExpertisePage = lazy(() => import("./pages/ExpertisePage"));
const ServicePage = lazy(() => import("./pages/ServicePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const CreditsPage = lazy(() => import("./pages/CreditsPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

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
