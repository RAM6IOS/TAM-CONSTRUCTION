import { SafeImage } from '../components/SafeImage';
import { IMAGES, PageRoute } from '../data/tamData';

interface AboutPageProps {
  onNavigate: (route: PageRoute, anchor?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <>
      {/* HERO */}
      <section className="bg-secondary text-on-secondary py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span className="w-8 h-0.5 bg-primary" aria-hidden="true" />
              <span className="font-label text-label-md uppercase tracking-wider text-on-secondary">
                À propos de TAM CONSTRUCTION
              </span>
            </div>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-on-secondary text-balance">
              Notre expertise au service de vos ambitions.
            </h1>
            <p className="font-body text-body-lg text-outline-variant max-w-xl text-pretty">
              Bureau d&apos;Études Techniques, Expertise et Entreprise de Réalisations Tous Corps d&apos;État opérant en Algérie.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] bg-surface-container-high rounded-xs overflow-hidden border border-surface-container-high">
              <SafeImage
                src={IMAGES.aboutEngineeringTeam}
                alt="Équipe d'ingénierie et de maîtrise d'œuvre sur chantier"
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
              Identité
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">
              Présentation de TAM CONSTRUCTION
            </h2>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-5">
            <p className="font-body text-body-lg text-on-surface text-pretty">
              TAM CONSTRUCTION réunit au sein d&apos;une même structure les compétences d&apos;un bureau d&apos;études techniques et d&apos;architecture ainsi que les capacités opérationnelles d&apos;une entreprise de réalisation tous corps d&apos;état.
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Cette double maîtrise nous permet d&apos;intervenir auprès des maîtres d&apos;ouvrage publics et privés en Algérie, depuis la phase d&apos;analyse technique et de conception architecturale jusqu&apos;à l&apos;exécution complète des ouvrages, le suivi de chantier et l&apos;expertise structurelle.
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
            <h2 className="font-headline text-headline-sm text-on-surface">Notre vision</h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Chaque projet de construction exige une cohérence totale entre la conception technique, la faisabilité économique et la qualité d&apos;exécution. Notre vision consiste à offrir aux porteurs de projets un interlocuteur rigoureux capable de traduire leurs objectifs en ouvrages durables, sûrs et conformes aux règles de l&apos;art.
            </p>
          </div>

          <div className="bg-surface border border-outline-variant rounded-xs p-8 md:p-10 flex flex-col gap-4">
            <span
              className="material-symbols-outlined text-headline-md text-primary"
              aria-hidden="true"
            >
              engineering
            </span>
            <h2 className="font-headline text-headline-sm text-on-surface">
              Notre approche professionnelle
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Nous privilégions une méthodologie structurée : diagnostic préalable, études de stabilité et d&apos;exécution détaillées, planification des travaux, contrôle des matériaux et traçabilité complète des interventions sur site.
            </p>
          </div>
        </div>
      </section>

      {/* NOS DOMAINES D'INTERVENTION */}
      <section className="bg-surface py-16 md:py-24 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-10">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-md uppercase tracking-wider text-primary">
              Savoir-faire
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Nos domaines d&apos;intervention
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border-t-2 border-primary pt-5 flex flex-col gap-2">
              <h3 className="font-title text-title-lg text-on-surface">Ingénierie &amp; Études</h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                Études de génie civil, conception architecturale, dimensionnement béton armé et charpente métallique.
              </p>
            </div>
            <div className="border-t-2 border-secondary pt-5 flex flex-col gap-2">
              <h3 className="font-title text-title-lg text-on-surface">Expertise &amp; Contrôle</h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                Diagnostics structurels, rapports techniques, suivi de chantier, métrés et études de prix.
              </p>
            </div>
            <div className="border-t-2 border-secondary pt-5 flex flex-col gap-2">
              <h3 className="font-title text-title-lg text-on-surface">Réalisation TCE</h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                Exécution de bâtiments résidentiels, tertiaires et industriels tous corps d&apos;état.
              </p>
            </div>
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
                alt="Structure en béton armé et contrôle qualité"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-label-md uppercase tracking-wider text-primary-hover">
              Exigence technique
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Notre engagement envers la qualité
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              La qualité d&apos;un ouvrage se construit dès la note de calcul et se vérifie à chaque étape du chantier. Nous veillons à la conformité des plans d&apos;exécution, au respect des normes techniques en vigueur et à la coordination rigoureuse des équipes sur le terrain.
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
                className="inline-flex items-center justify-center bg-surface hover:bg-surface-container text-on-surface border border-outline-variant px-6 py-3 rounded-xs font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <span>Contactez-nous</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
