import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Lang, PageRoute, TRANSLATIONS } from './data/tamData';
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

const LANG_STORAGE_KEY = 'tam_lang';

function normalizeRoute(pathname: string): PageRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.includes(cleaned as PageRoute)) {
    return cleaned as PageRoute;
  }
  return '/';
}

function getInitialLang(): Lang {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'ar' || paramLang === 'fr') {
      return paramLang;
    }
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'ar' || stored === 'fr') {
      return stored;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'fr';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => getInitialLang());
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [pendingAnchor, setPendingAnchor] = useState<string | undefined>(() =>
    window.location.hash ? window.location.hash.slice(1) : undefined
  );
  const [contactProjectType, setContactProjectType] = useState<string>('');

  const handleChangeLang = useCallback((nextLang: Lang) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage access errors
    }
  }, []);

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
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const t = TRANSLATIONS[lang];
    document.title = t.pageTitles[currentRoute];
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', t.metaDescription);
    }
  }, [currentRoute, lang]);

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
      <Header
        currentRoute={currentRoute}
        lang={lang}
        onChangeLang={handleChangeLang}
        onNavigate={navigate}
      />

      <main className="flex-1">
        {currentRoute === '/' && <HomePage lang={lang} onNavigate={navigate} />}
        {currentRoute === '/a-propos' && <AboutPage lang={lang} onNavigate={navigate} />}
        {currentRoute === '/nos-services' && <ServicesPage lang={lang} onNavigate={navigate} />}
        {currentRoute === '/nos-realisations' && (
          <ProjectsPage lang={lang} onNavigate={navigate} />
        )}
        {currentRoute === '/expertise' && <ExpertisePage lang={lang} onNavigate={navigate} />}
        {currentRoute === '/contact' && (
          <ContactPage lang={lang} initialProjectType={contactProjectType} />
        )}
      </main>

      <Footer lang={lang} onNavigate={navigate} />
    </div>
  );
}
