import { SafeImage } from '../components/SafeImage';
import { IMAGES, Lang, PageRoute, TRANSLATIONS } from '../data/tamData';

interface ExpertisePageProps {
  lang: Lang;
  onNavigate: (route: PageRoute, anchor?: string, preselectProjectType?: string) => void;
}

export function ExpertisePage({ lang, onNavigate }: ExpertisePageProps) {
  const t = TRANSLATIONS[lang].expertise;

  return (
    <>
      {/* HERO */}
      <section className="relative bg-secondary text-on-secondary overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.expertiseBlueprints}
            alt={t.heroImageAlt}
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-secondary/70" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28 flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-primary" aria-hidden="true" />
            <span className="font-label text-label-md uppercase tracking-wider text-on-secondary">
              {t.heroEyebrow}
            </span>
          </div>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-on-secondary max-w-3xl text-balance">
            {t.heroTitle}
          </h1>
          <p className="font-body text-body-lg text-outline-variant max-w-2xl">
            {t.heroSubtitle}
          </p>
        </div>
      </section>

      {/* 6 PILLARS OF EXPERTISE */}
      <section className="bg-surface py-16 md:py-24 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {t.pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="bg-surface-container-low border border-outline-variant rounded-xs p-8 flex flex-col gap-3"
              >
                <span
                  className="material-symbols-outlined text-headline-md text-primary-hover"
                  aria-hidden="true"
                >
                  {pillar.icon}
                </span>
                <h2 className="font-title text-title-lg text-on-surface">{pillar.title}</h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNICAL DETAIL SPLIT */}
      <section className="bg-surface-container-low py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-video bg-surface border border-outline-variant rounded-xs overflow-hidden">
              <SafeImage
                src={IMAGES.serviceExpertise}
                alt={t.splitImageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-label-md uppercase tracking-wider text-primary-hover">
              {t.splitEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {t.splitTitle}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {t.splitBody}
            </p>
            <div className="pt-2">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact', undefined, 'expertise');
                }}
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-on-primary px-6 py-3 rounded-xs font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <span>{t.splitCta}</span>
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
