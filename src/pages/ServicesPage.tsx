import { SafeImage } from '../components/SafeImage';
import { DETAILED_SERVICES, PageRoute } from '../data/tamData';

interface ServicesPageProps {
  onNavigate: (route: PageRoute, anchor?: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* PAGE HEADER */}
      <section className="bg-secondary text-on-secondary py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-primary" aria-hidden="true" />
            <span className="font-label text-label-md uppercase tracking-wider text-on-secondary">
              Offre technique &amp; opérationnelle
            </span>
          </div>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-on-secondary max-w-3xl text-balance">
            Nos services d&apos;ingénierie, d&apos;expertise et de réalisation
          </h1>
          <p className="font-body text-body-lg text-outline-variant max-w-2xl">
            Six pôles complémentaires pour concevoir, calculer, contrôler et bâtir vos ouvrages avec rigueur.
          </p>

          {/* Anchor quick links */}
          <div className="flex flex-wrap gap-3 pt-4">
            {DETAILED_SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(service.id);
                }}
                className="bg-surface-container-high hover:bg-primary text-on-secondary px-4 py-2 rounded-xs font-label text-label-md transition-colors whitespace-nowrap shrink-0"
              >
                {service.quickLabel}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6 SERVICE SECTIONS */}
      {DETAILED_SERVICES.map((service, index) => {
        const isLast = index === DETAILED_SERVICES.length - 1;
        const bgClass =
          service.bgTone === 'surface' ? 'bg-surface' : 'bg-surface-container-low';
        const imgBgClass =
          service.bgTone === 'surface' ? 'bg-surface-container-low' : 'bg-surface';
        const iconColorClass =
          service.bgTone === 'surface' ? 'text-primary' : 'text-primary-hover';

        return (
          <section
            key={service.id}
            id={service.id}
            className={`${bgClass} py-16 md:py-20 scroll-mt-20 ${
              isLast ? '' : 'border-b border-outline-variant'
            }`}
          >
            <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div
                className={`lg:col-span-6 flex flex-col gap-5 ${
                  service.reverseOnDesktop ? 'lg:order-2' : ''
                }`}
              >
                <span
                  className={`font-label text-label-sm uppercase tracking-widest ${iconColorClass} tabular-nums`}
                >
                  {service.badge}
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                  {service.title}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  {service.description}
                </p>

                {service.bullets && service.bullets.length > 0 && (
                  <ul
                    className={
                      service.bulletCols === 2
                        ? 'grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2'
                        : 'flex flex-col gap-3 pt-2'
                    }
                  >
                    {service.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-center gap-2 font-body text-body-md text-on-surface"
                      >
                        <span
                          className={`material-symbols-outlined text-title-md ${iconColorClass}`}
                          aria-hidden="true"
                        >
                          check_small
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {service.hasCta && (
                  <div className="pt-2">
                    <a
                      href="/contact"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/contact');
                      }}
                      className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-on-primary px-6 py-3 rounded-xs font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0"
                    >
                      <span>Demander un devis</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </a>
                  </div>
                )}
              </div>

              <div className={`lg:col-span-6 ${service.reverseOnDesktop ? 'lg:order-1' : ''}`}>
                <div
                  className={`aspect-[4/3] ${imgBgClass} border border-outline-variant rounded-xs overflow-hidden`}
                >
                  <SafeImage
                    src={service.image}
                    alt={service.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
