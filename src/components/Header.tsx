import { useState } from 'react';
import { IMAGES, Lang, PageRoute, TRANSLATIONS } from '../data/tamData';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  currentRoute: PageRoute;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onNavigate: (route: PageRoute, anchor?: string) => void;
}

export function Header({ currentRoute, lang, onChangeLang, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang];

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
          aria-label={t.header.logoAriaLabel}
        >
          <div className="w-28 sm:w-32 h-16 sm:h-[72px] overflow-hidden flex items-center justify-center">
            <SafeImage
              src={IMAGES.logo}
              alt="TAM CONSTRUCTION"
              className="w-28 sm:w-32 h-28 sm:h-32 max-w-none object-contain"
            />
          </div>
        </a>

        <nav aria-label={t.header.mainNavLabel} className="hidden lg:flex items-center gap-6 xl:gap-8">
          {t.navItems.map((item) => {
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

        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label={t.header.langSwitcherLabel}
            className="inline-flex items-center border border-outline-variant rounded-xs bg-surface-container-low p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeLang('fr')}
              aria-pressed={lang === 'fr'}
              className={`px-2.5 py-1.5 font-label text-label-md rounded-xs transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'fr'
                  ? 'bg-surface text-primary shadow-xs font-semibold'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('ar')}
              aria-pressed={lang === 'ar'}
              className={`px-2.5 py-1.5 font-label text-label-md rounded-xs transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'ar'
                  ? 'bg-surface text-primary shadow-xs font-semibold'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              العربية
            </button>
          </div>

          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="hidden sm:inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-on-primary px-5 py-3 rounded-xs font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {t.header.ctaButton}
          </a>

          <button
            id="mobile-menu-btn"
            type="button"
            aria-label={mobileMenuOpen ? t.header.closeMenuLabel : t.header.openMenuLabel}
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
          <nav aria-label={t.header.mobileNavLabel} className="flex flex-col gap-3">
            {t.navItems.map((item) => {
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
              {t.header.ctaButton}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
