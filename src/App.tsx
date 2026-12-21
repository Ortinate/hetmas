import { useCallback, useEffect, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { getDivisionBySlug } from './data/companyProfile';
import { useRouter } from './lib/router';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { HseqPage } from './pages/HseqPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesPage } from './pages/ServicesPage';

export default function App() {
  const route = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const initialPathRef = useRef(route.pathname);

  const handleOpenMenu = useCallback(() => setMenuOpen(true), []);
  const handleCloseMenu = useCallback(() => setMenuOpen(false), []);

  const activeDivision =
    route.page === 'service-detail' && route.slug
      ? getDivisionBySlug(route.slug)
      : undefined;

  useEffect(() => {
    setMenuOpen(false);
    if (initialPathRef.current !== route.pathname) {
      initialPathRef.current = route.pathname;
      try {
        mainRef.current?.focus({ preventScroll: true });
      } catch {
        mainRef.current?.focus();
      }
    }
  }, [route.pathname]);

  useEffect(() => {
    switch (route.page) {
      case 'home':
        document.title =
          'Hetmas Company Limited — Engineering, Construction & Industrial Support';
        break;
      case 'services':
        document.title = 'Services — Hetmas Company Limited';
        break;
      case 'service-detail':
        document.title = activeDivision
          ? `${activeDivision.title} — Hetmas Company Limited`
          : 'Page Not Found — Hetmas Company Limited';
        break;
      case 'hseq':
        document.title = 'HSEQ, Quality & Project Delivery — Hetmas Company Limited';
        break;
      case 'about':
        document.title = 'About Hetmas Company Limited';
        break;
      case 'contact':
        document.title = 'Contact & Technical Inquiries — Hetmas Company Limited';
        break;
      default:
        document.title = 'Page Not Found — Hetmas Company Limited';
        break;
    }
  }, [route.page, activeDivision]);

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <HomePage />;
      case 'services':
        return <ServicesPage />;
      case 'service-detail':
        return route.slug ? <ServiceDetailPage slug={route.slug} /> : <NotFoundPage />;
      case 'hseq':
        return <HseqPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage preselectedService={route.queryParams.service} />;
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <div id="top" className="hetmas-shell flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[#111315] focus:text-[#FFFFFF] focus:font-medium focus:text-sm"
      >
        Skip to main content
      </a>

      <Header
        currentPage={route.page}
        menuOpen={menuOpen}
        onOpenMenu={handleOpenMenu}
        onCloseMenu={handleCloseMenu}
      />

      <main id="main-content" ref={mainRef} tabIndex={-1} className="flex-1 focus:outline-none">
        {renderPage()}
      </main>

      <Footer />
    </div>
  );
}
