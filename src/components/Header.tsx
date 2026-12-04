import { useState } from 'react';
import { IMAGES, NAV_ITEMS, PageRoute } from '../data/tamData';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, anchor?: string) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: PageRoute,
    anchor?: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route, anchor);
  };

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between gap-6">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-primary rounded-xs"
          aria-label="TAM CONSTRUCTION — Accueil"
        >
          <SafeImage
            src={IMAGES.logo}
            alt="TAM CONSTRUCTION"
            className="h-14 w-auto object-contain"
          />
        </a>

        <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-label-lg py-1 border-b-2 transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary ${
                  isActive
                    ? 'text-primary border-primary'
                    : 'text-on-surface hover:text-primary border-transparent'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-4 shrink-0">
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="hidden sm:inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-on-primary px-6 py-3 rounded-xs font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Demander un devis
          </a>
          <button
            id="mobile-menu-btn"
            type="button"
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 bg-surface hover:bg-surface-container-low text-on-surface border border-outline-variant rounded-xs transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-surface border-t border-outline-variant px-6 py-6"
        >
          <nav aria-label="Navigation mobile" className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-label text-label-lg py-2.5 px-3 rounded-xs transition-colors ${
                    isActive
                      ? 'text-primary bg-surface-container-low font-semibold'
                      : 'text-on-surface hover:text-primary hover:bg-surface-container-low'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="mt-2 inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-on-primary px-6 py-3 rounded-xs font-label text-label-lg transition-colors"
            >
              Demander un devis
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
