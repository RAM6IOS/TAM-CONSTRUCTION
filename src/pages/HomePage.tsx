import { SafeImage } from '../components/SafeImage';
import { IMAGES, Lang, PageRoute, TRANSLATIONS } from '../data/tamData';

interface HomePageProps {
  lang: Lang;
  onNavigate: (route: PageRoute, anchor?: string) => void;
}

export function HomePage({ lang, onNavigate }: HomePageProps) {
  const t = TRANSLATIONS[lang].home;

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative bg-secondary text-on-secondary overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.heroArchitecture}
            alt={t.heroImageAlt}
            className="w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-secondary/65" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-9 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-0.5 bg-primary" aria-hidden="true" />
              <span className="font-label text-label-md uppercase tracking-wider text-on-secondary">
                {t.heroEyebrow}
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-secondary text-balance">
              {t.heroTitle}
            </h1>
            <p className="font-body text-body-lg text-on-secondary max-w-2xl text-pretty">
              {t.heroSubtitle}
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
                <span>{t.heroPrimaryCta}</span>
                <span
                  className="material-symbols-outlined text-title-md rtl:rotate-180"
                  aria-hidden="true"
                >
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
                <span>{t.heroSecondaryCta}</span>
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
                {t.aboutEyebrow}
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              {t.aboutTitle}
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              {t.aboutBody}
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
                <span>{t.aboutCta}</span>
                <span
                  className="material-symbols-outlined text-title-md rtl:rotate-180"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-video bg-surface-container-low border border-outline-variant rounded-xs overflow-hidden">
              <SafeImage
                src={IMAGES.aboutEngineeringTeam}
                alt={t.aboutImageAlt}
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
                  {t.servicesEyebrow}
                </span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                {t.servicesTitle}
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
              <span>{t.servicesAllLink}</span>
              <span
                className="material-symbols-outlined text-title-md rtl:rotate-180"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {t.serviceCards.map((service) => (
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
                    <span>{t.servicesReadMore}</span>
                    <span
                      className="material-symbols-outlined text-title-md rtl:rotate-180"
                      aria-hidden="true"
                    >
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
                {t.approachEyebrow}
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-secondary">
              {t.approachTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.approachSteps.map((step, idx) => (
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
                  {t.galleryEyebrow}
                </span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                {t.galleryTitle}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">{t.gallerySubtitle}</p>
            </div>
            <a
              href="/nos-realisations"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/nos-realisations');
              }}
              className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:text-primary-hover transition-colors duration-state-change shrink-0"
            >
              <span>{t.galleryAllLink}</span>
              <span
                className="material-symbols-outlined text-title-md rtl:rotate-180"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {t.galleryItems.map((item) => (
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
                    {t.galleryCardAction}
                  </span>
                  <span
                    className="material-symbols-outlined text-title-md text-primary rtl:rotate-180"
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
                {t.whyEyebrow}
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              {t.whyTitle}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {t.whySubtitle}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {t.whyItems.map((item) => (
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
                {t.whyHighlight.icon}
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-on-surface">
                  {t.whyHighlight.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {t.whyHighlight.description}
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
                {t.finalCtaTitle}
              </h2>
              <p className="font-body text-body-lg text-outline-variant">{t.finalCtaSubtitle}</p>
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
                <span>{t.finalCtaButton}</span>
                <span
                  className="material-symbols-outlined text-title-md rtl:rotate-180"
                  aria-hidden="true"
                >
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
