import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PAGE_TITLES, PageRoute } from './data/tamData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ExpertisePage } from './pages/ExpertisePage';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServicesPage } from './pages/ServicesPage';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/a-propos',
  '/nos-services',
  '/nos-realisations',
  '/expertise',
  '/contact',
];

function normalizeRoute(pathname: string): PageRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.includes(cleaned as PageRoute)) {
    return cleaned as PageRoute;
  }
  return '/';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [pendingAnchor, setPendingAnchor] = useState<string | undefined>(() =>
    window.location.hash ? window.location.hash.slice(1) : undefined
  );
  const [contactProjectType, setContactProjectType] = useState<string>('');

  const navigate = useCallback(
    (route: PageRoute, anchor?: string, preselectProjectType?: string) => {
      const targetUrl = anchor ? `${route}#${anchor}` : route;
      if (window.location.pathname + window.location.hash !== targetUrl) {
        window.history.pushState({ route, anchor }, '', targetUrl);
      }

      if (preselectProjectType !== undefined) {
        setContactProjectType(preselectProjectType);
      } else if (route !== '/contact') {
        setContactProjectType('');
      }

      setCurrentRoute(route);
      setPendingAnchor(anchor);

      if (!anchor) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizeRoute(window.location.pathname));
      setPendingAnchor(window.location.hash ? window.location.hash.slice(1) : undefined);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentRoute];
  }, [currentRoute]);

  useEffect(() => {
    if (!pendingAnchor) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(pendingAnchor);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setPendingAnchor(undefined);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [currentRoute, pendingAnchor]);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header currentRoute={currentRoute} onNavigate={navigate} />

      <main className="flex-1">
        {currentRoute === '/' && <HomePage onNavigate={navigate} />}
        {currentRoute === '/a-propos' && <AboutPage onNavigate={navigate} />}
        {currentRoute === '/nos-services' && <ServicesPage onNavigate={navigate} />}
        {currentRoute === '/nos-realisations' && <ProjectsPage onNavigate={navigate} />}
        {currentRoute === '/expertise' && <ExpertisePage onNavigate={navigate} />}
        {currentRoute === '/contact' && (
          <ContactPage initialProjectType={contactProjectType} />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
