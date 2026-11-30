import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { PerspectiveProvider } from "./lib/perspective";
import Home from "./pages/Home";
import WorkPage from "./pages/WorkPage";
import CasePage from "./pages/CasePage";
import ExpertisePage from "./pages/ExpertisePage";
import ServicePage from "./pages/ServicePage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import CreditsPage from "./pages/CreditsPage";
import NotFound from "./pages/NotFound";

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <PerspectiveProvider>
      <a href="#main" className="skip-link">Ga naar de inhoud</a>
      <ScrollManager />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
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
      </main>
      <Footer />
    </PerspectiveProvider>
  );
}
