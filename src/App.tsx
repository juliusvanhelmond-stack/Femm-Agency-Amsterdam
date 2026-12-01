import { lazy, Suspense, useEffect, useRef } from "react";
import { Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import Home from "./pages/Home";
import { CrownIntro } from "./components/CrownIntro";
const pages = {
  projects: () => import("./pages/ProjectsPage"),
  case: () => import("./pages/CasePage"),
  services: () => import("./pages/ServicesPage"),
  service: () => import("./pages/ServicePage"),
  about: () => import("./pages/AboutPage"),
  contact: () => import("./pages/ContactPage"),
  credits: () => import("./pages/CreditsPage"),
  notFound: () => import("./pages/NotFound"),
};
const ProjectsPage = lazy(pages.projects);
const CasePage = lazy(pages.case);
const ServicesPage = lazy(pages.services);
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

/** Old addresses from the previous demo keep working. */
function Moved({ to }: { to: string }) {
  const { slug } = useParams();
  return <Navigate to={slug ? `${to}/${slug}` : to} replace />;
}

/** After a page change: back to the top and focus on the page title, so keyboard and screen reader users start there. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { requestAnimationFrame(() => el.scrollIntoView({ block: "start" })); return; }
    }
    window.scrollTo(0, 0);
    if (first.current) { first.current = false; return; }
    const t = window.setTimeout(() => document.querySelector<HTMLElement>("h1[tabindex='-1']")?.focus({ preventScroll: true }), 50);
    return () => window.clearTimeout(t);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  return (
    <>
      <a href="#main" className="skip">Ga naar de inhoud</a>
      <ScrollManager />
      <CrownIntro />
      <PrefetchPages />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <div key={pathname} className="page-in">
        <Suspense fallback={<div data-route-loading className="min-h-[100svh]" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/diensten" element={<ServicesPage />} />
          <Route path="/diensten/:slug" element={<ServicePage />} />
          <Route path="/projecten" element={<ProjectsPage />} />
          <Route path="/projecten/:slug" element={<CasePage />} />
          <Route path="/werk" element={<Moved to="/projecten" />} />
          <Route path="/werk/:slug" element={<Moved to="/projecten" />} />
          <Route path="/expertise" element={<Moved to="/diensten" />} />
          <Route path="/expertise/:slug" element={<Moved to="/diensten" />} />
          <Route path="/over-femm" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/beeldverantwoording" element={<CreditsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}
