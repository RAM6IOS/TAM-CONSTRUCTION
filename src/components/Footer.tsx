import { DOMAINES_CLES_LINKS, IMAGES, NAV_ITEMS, PageRoute } from '../data/tamData';
import { SafeImage } from './SafeImage';

interface FooterProps {
  onNavigate: (route: PageRoute, anchor?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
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
          <div className="bg-surface p-3 rounded-xs inline-block w-fit">
            <SafeImage
              src={IMAGES.logo}
              alt="TAM CONSTRUCTION"
              className="h-12 w-auto object-contain"
            />
          </div>
          <p className="font-body text-body-sm text-outline-variant">
            Bureau d&apos;Études Techniques et Expertise — Entreprise de Réalisations Tous Corps d&apos;État en Algérie.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-title text-title-md text-on-secondary">Navigation</h3>
          <ul className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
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
          <h3 className="font-title text-title-md text-on-secondary">Domaines clés</h3>
          <ul className="flex flex-col gap-2">
            {DOMAINES_CLES_LINKS.map((link) => (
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
          <h3 className="font-title text-title-md text-on-secondary">Coordonnées</h3>
          <ul className="flex flex-col gap-2 font-body text-body-sm text-outline-variant">
            <li>Algérie — [Adresse du siège à compléter]</li>
            <li>[Téléphone à compléter]</li>
            <li>[Email de contact à compléter]</li>
          </ul>
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="mt-2 inline-flex items-center gap-2 font-label text-label-lg text-on-secondary hover:underline whitespace-nowrap shrink-0"
          >
            <span>Demander un devis</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </a>
        </div>
      </div>

      <div className="border-t border-surface-container-high">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-body-sm text-outline-variant">
          <span>© TAM CONSTRUCTION — Tous droits réservés.</span>
          <span>Concept de site corporate préparé par BITA Agency</span>
        </div>
      </div>
    </footer>
  );
}
