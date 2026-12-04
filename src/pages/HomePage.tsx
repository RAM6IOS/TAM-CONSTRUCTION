import { SafeImage } from '../components/SafeImage';
import {
  APPROACH_STEPS,
  HOME_GALLERY_ITEMS,
  HOME_SERVICE_CARDS,
  IMAGES,
  PageRoute,
  WHY_CHOOSE_ITEMS,
} from '../data/tamData';

interface HomePageProps {
  onNavigate: (route: PageRoute, anchor?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative bg-secondary text-on-secondary overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.heroArchitecture}
            alt="Ouvrage architectural moderne en béton et verre en Algérie"
            className="w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-secondary/65" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-9 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-0.5 bg-primary" aria-hidden="true" />
              <span className="font-label text-label-md uppercase tracking-wider text-on-secondary">
                Bureau d&apos;Études Techniques &amp; Réalisation TCE
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-secondary text-balance">
              Construire avec précision. Réaliser avec confiance.
            </h1>
            <p className="font-body text-body-lg text-on-secondary max-w-2xl text-pretty">
              Votre partenaire en études techniques, expertise et réalisation de projets de construction tous corps d&apos;état.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="/nos-services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/nos-services');
                }}
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-on-primary px-6 py-3 rounded-xs font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <span>Découvrir nos services</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex items-center justify-center bg-surface hover:bg-surface-container-low text-on-surface px-6 py-3 rounded-xs font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <span>Discuter de votre projet</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PRÉSENTATION */}
      <section className="bg-surface py-16 md:py-24 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span className="w-6 h-0.5 bg-primary" aria-hidden="true" />
              <span className="font-label text-label-md uppercase tracking-wider text-primary">
                Présentation
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Une expertise technique au service de vos projets.
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              TAM CONSTRUCTION accompagne les projets de construction à travers les études techniques, l&apos;expertise et les travaux de réalisation, avec une approche axée sur la rigueur, la qualité et la maîtrise technique.
            </p>
            <div className="pt-2">
              <a
                href="/a-propos"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/a-propos');
                }}
                className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:text-primary-hover transition-colors duration-state-change"
              >
                <span>Découvrir l&apos;entreprise</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-video bg-surface-container-low border border-outline-variant rounded-xs overflow-hidden">
              <SafeImage
                src={IMAGES.aboutEngineeringTeam}
                alt="Ingénieurs et architectes consultant des plans techniques sur chantier"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* NOS DOMAINES D'INTERVENTION (6 SERVICES) */}
      <section className="bg-surface-container-low py-16 md:py-24 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="w-6 h-0.5 bg-primary" aria-hidden="true" />
                <span className="font-label text-label-md uppercase tracking-wider text-primary-hover">
                  Pôles de compétences
                </span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Nos domaines d&apos;intervention
              </h2>
            </div>
            <a
              href="/nos-services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/nos-services');
              }}
              className="inline-flex items-center gap-2 font-label text-label-lg text-on-surface hover:text-primary-hover transition-colors duration-state-change shrink-0"
            >
              <span>Tous nos services</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {HOME_SERVICE_CARDS.map((service) => (
              <article
                key={service.title}
                className="bg-surface border border-outline-variant rounded-xs overflow-hidden flex flex-col justify-between h-full"
              >
                <div>
                  <div className="aspect-[4/3] bg-surface-container overflow-hidden">
                    <SafeImage
                      src={service.image}
                      alt={service.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-2">
                    <h3 className="font-title text-title-lg text-on-surface">{service.title}</h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {service.description}
                    </p>
                  </div>
                </div>
                <footer className="px-6 pb-6 pt-3 border-t border-outline-variant">
                  <a
                    href={service.anchor ? `${service.route}#${service.anchor}` : service.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(service.route, service.anchor);
                    }}
                    className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:text-primary-hover transition-colors duration-state-change"
                  >
                    <span>En savoir plus</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </a>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* NOTRE APPROCHE (4 ÉTAPES) */}
      <section className="bg-secondary text-on-secondary py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="w-6 h-0.5 bg-primary" aria-hidden="true" />
              <span className="font-label text-label-md uppercase tracking-wider text-on-secondary">
                Méthodologie
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-secondary">
              Notre approche
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {APPROACH_STEPS.map((step, idx) => (
              <div
                key={step.num}
                className={`border-t-2 ${
                  idx === 0 ? 'border-primary' : 'border-surface-container-high'
                } pt-6 flex flex-col gap-3`}
              >
                <span className="font-label text-label-sm uppercase tracking-widest text-on-secondary tabular-nums">
                  {step.num}
                </span>
                <h3 className="font-title text-title-lg text-on-secondary">{step.title}</h3>
                <p className="font-body text-body-sm text-outline-variant">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOS RÉALISATIONS (GALERIE ILLUSTRATIVE) */}
      <section className="bg-surface py-16 md:py-24 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="w-6 h-0.5 bg-primary" aria-hidden="true" />
                <span className="font-label text-label-md uppercase tracking-wider text-primary">
                  Galerie illustrative
                </span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Nos réalisations
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Exemples visuels illustrant nos typologies d&apos;intervention en études, structures et construction tous corps d&apos;état.
              </p>
            </div>
            <a
              href="/nos-realisations"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/nos-realisations');
              }}
              className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:text-primary-hover transition-colors duration-state-change shrink-0"
            >
              <span>Explorer la galerie</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {HOME_GALLERY_ITEMS.map((item) => (
              <a
                key={item.title}
                href="/nos-realisations"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/nos-realisations');
                }}
                className="group bg-surface border border-outline-variant hover:border-secondary rounded-xs overflow-hidden flex flex-col justify-between h-full transition-colors duration-state-change"
              >
                <div>
                  <div className="aspect-[4/3] bg-surface-container overflow-hidden">
                    <SafeImage
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-2">
                    <span className="font-label text-label-md uppercase tracking-wider text-primary">
                      {item.category}
                    </span>
                    <h3 className="font-title text-title-lg text-on-surface group-hover:text-primary transition-colors duration-state-change">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-outline-variant flex items-center justify-between">
                  <span className="font-label text-label-lg text-on-surface group-hover:text-primary">
                    Voir le projet
                  </span>
                  <span
                    className="material-symbols-outlined text-title-md text-primary"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* POURQUOI NOUS CHOISIR */}
      <section className="bg-surface-container-low py-16 md:py-24 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="w-6 h-0.5 bg-primary" aria-hidden="true" />
              <span className="font-label text-label-md uppercase tracking-wider text-primary-hover">
                Engagements
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Pourquoi nous choisir ?
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Une gouvernance technique unifiée entre le bureau d&apos;études et le terrain, pour sécuriser chaque phase de votre investissement.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.title}
                className="bg-surface border border-outline-variant rounded-xs p-6 flex flex-col gap-2"
              >
                <span
                  className="material-symbols-outlined text-headline-md text-primary"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
                <p className="font-body text-body-sm text-on-surface-variant">{item.description}</p>
              </div>
            ))}
            <div className="sm:col-span-2 bg-surface border border-outline-variant rounded-xs p-6 flex items-start gap-4">
              <span
                className="material-symbols-outlined text-headline-md text-primary shrink-0"
                aria-hidden="true"
              >
                handshake
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-on-surface">
                  Accompagnement du projet
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Un interlocuteur technique dédié de l&apos;avant-projet jusqu&apos;à la livraison de l&apos;ouvrage.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-surface py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="bg-secondary text-on-secondary rounded-xs p-8 md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex flex-col gap-3 max-w-2xl">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-secondary">
                Vous avez un projet de construction ?
              </h2>
              <p className="font-body text-body-lg text-outline-variant">
                Échangeons sur votre projet et identifions les solutions techniques adaptées à vos besoins.
              </p>
            </div>
            <div className="shrink-0">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-on-primary px-6 py-3 rounded-xs font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <span>Contactez-nous</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
