import { IMAGES, Lang, PageRoute, TRANSLATIONS } from '../data/tamData';
import { SafeImage } from './SafeImage';

interface FooterProps {
  lang: Lang;
  onNavigate: (route: PageRoute, anchor?: string) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const t = TRANSLATIONS[lang];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: PageRoute,
    anchor?: string
  ) => {
    e.preventDefault();
    onNavigate(route, anchor);
  };

  return (
    <footer className="bg-secondary text-on-secondary border-t border-surface-container-high">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="flex flex-col gap-4">
          <div className="bg-surface px-3 py-2 rounded-xs inline-block w-fit">
            <div className="w-36 h-[78px] overflow-hidden flex items-center justify-center">
              <SafeImage
                src={IMAGES.logo}
                alt="TAM CONSTRUCTION"
                className="w-36 h-36 max-w-none object-contain"
              />
            </div>
          </div>
          <p className="font-body text-body-sm text-outline-variant">{t.footer.tagline}</p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-title text-title-md text-on-secondary">{t.footer.navTitle}</h3>
          <ul className="flex flex-col gap-2">
            {t.navItems.map((item) => (
              <li key={item.path}>
                <a
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className="font-body text-body-sm text-outline-variant hover:text-on-secondary transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-title text-title-md text-on-secondary">{t.footer.domainsTitle}</h3>
          <ul className="flex flex-col gap-2">
            {t.footer.domainsLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.anchor ? `${link.path}#${link.anchor}` : link.path}
                  onClick={(e) => handleLinkClick(e, link.path, link.anchor)}
                  className="font-body text-body-sm text-outline-variant hover:text-on-secondary transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-title text-title-md text-on-secondary">{t.footer.contactTitle}</h3>
          <ul className="flex flex-col gap-2 font-body text-body-sm text-outline-variant">
            <li>{t.footer.address}</li>
            <li>{t.footer.phone}</li>
            <li>{t.footer.email}</li>
          </ul>
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="mt-2 inline-flex items-center gap-2 font-label text-label-lg text-on-secondary hover:underline whitespace-nowrap shrink-0"
          >
            <span>{t.footer.ctaLink}</span>
            <span
              className="material-symbols-outlined text-title-md rtl:rotate-180"
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </a>
        </div>
      </div>

      <div className="border-t border-surface-container-high">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-body-sm text-outline-variant">
          <span>{t.footer.copyright}</span>
          <span>{t.footer.credit}</span>
        </div>
      </div>
    </footer>
  );
}
