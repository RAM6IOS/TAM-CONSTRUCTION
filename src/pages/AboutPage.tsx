import { SafeImage } from '../components/SafeImage';
import { IMAGES, Lang, PageRoute, TRANSLATIONS } from '../data/tamData';

interface AboutPageProps {
  lang: Lang;
  onNavigate: (route: PageRoute, anchor?: string) => void;
}

export function AboutPage({ lang, onNavigate }: AboutPageProps) {
  const t = TRANSLATIONS[lang].about;

  return (
    <>
      {/* HERO */}
      <section className="bg-secondary text-on-secondary py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span className="w-8 h-0.5 bg-primary" aria-hidden="true" />
              <span className="font-label text-label-md uppercase tracking-wider text-on-secondary">
                {t.heroEyebrow}
              </span>
            </div>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-on-secondary text-balance">
              {t.heroTitle}
            </h1>
            <p className="font-body text-body-lg text-outline-variant max-w-xl text-pretty">
              {t.heroSubtitle}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] bg-surface-container-high rounded-xs overflow-hidden border border-surface-container-high">
              <SafeImage
                src={IMAGES.aboutEngineeringTeam}
                alt={t.heroImageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* PRÉSENTATION DE TAM CONSTRUCTION */}
      <section className="bg-surface py-16 md:py-24 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 flex flex-col gap-3">
            <span className="font-label text-label-md uppercase tracking-wider text-primary">
              {t.identityEyebrow}
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">{t.identityTitle}</h2>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-5">
            <p className="font-body text-body-lg text-on-surface text-pretty">{t.identityPara1}</p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {t.identityPara2}
            </p>
          </div>
        </div>
      </section>

      {/* NOTRE VISION & APPROCHE PROFESSIONNELLE */}
      <section className="bg-surface-container-low py-16 md:py-24 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <div className="bg-surface border border-outline-variant rounded-xs p-8 md:p-10 flex flex-col gap-4">
            <span
              className="material-symbols-outlined text-headline-md text-primary"
              aria-hidden="true"
            >
              visibility
            </span>
            <h2 className="font-headline text-headline-sm text-on-surface">{t.visionTitle}</h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {t.visionBody}
            </p>
          </div>

          <div className="bg-surface border border-outline-variant rounded-xs p-8 md:p-10 flex flex-col gap-4">
            <span
              className="material-symbols-outlined text-headline-md text-primary"
              aria-hidden="true"
            >
              engineering
            </span>
            <h2 className="font-headline text-headline-sm text-on-surface">{t.approachTitle}</h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {t.approachBody}
            </p>
          </div>
        </div>
      </section>

      {/* NOS DOMAINES D'INTERVENTION */}
      <section className="bg-surface py-16 md:py-24 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-10">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-md uppercase tracking-wider text-primary">
              {t.domainsEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {t.domainsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.domainsList.map((domain, idx) => (
              <div
                key={domain.title}
                className={`border-t-2 ${
                  idx === 0 ? 'border-primary' : 'border-secondary'
                } pt-5 flex flex-col gap-2`}
              >
                <h3 className="font-title text-title-lg text-on-surface">{domain.title}</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {domain.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOTRE ENGAGEMENT ENVERS LA QUALITÉ */}
      <section className="bg-surface-container-low py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-video bg-surface-container border border-outline-variant rounded-xs overflow-hidden">
              <SafeImage
                src={IMAGES.serviceCivilEngineering}
                alt={t.qualityImageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-label-md uppercase tracking-wider text-primary-hover">
              {t.qualityEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {t.qualityTitle}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {t.qualityBody}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="/nos-services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/nos-services');
                }}
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-on-primary px-6 py-3 rounded-xs font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <span>{t.qualityPrimaryCta}</span>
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
                className="inline-flex items-center justify-center bg-surface hover:bg-surface-container text-on-surface border border-outline-variant px-6 py-3 rounded-xs font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <span>{t.qualitySecondaryCta}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
