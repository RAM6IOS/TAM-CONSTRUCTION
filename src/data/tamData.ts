export type Lang = 'fr' | 'ar';

export type PageRoute =
  | '/'
  | '/a-propos'
  | '/nos-services'
  | '/nos-realisations'
  | '/expertise'
  | '/contact';

export type ProjectCategoryKey =
  | 'all'
  | 'Construction'
  | 'Structures métalliques'
  | 'Béton armé'
  | 'Architecture'
  | 'Études techniques'
  | 'Rénovation';

export const PROJECT_CATEGORY_KEYS: ProjectCategoryKey[] = [
  'all',
  'Construction',
  'Structures métalliques',
  'Béton armé',
  'Architecture',
  'Études techniques',
  'Rénovation',
];

export const IMAGES = {
  logo: '/assets/aistudio/cDc44qkRvLjgRFmWPBGLBfOop9Q86l70q52vP6nA_cb2a692a.jpg',
  heroArchitecture:
    'https://lh3.googleusercontent.com/aida/ALJJyrCJlJCbiDKEnqM7HOG7kgc5gKg575vyLQdPTWj_lfrDaEDBOCgu47tnEy9Uz3MMrjMHoMTm_5atrGbKaCf4ITPwLmQafePOKP8lGImQRtT5K9_zM-rJyOqZN_NvXUC_kS19Uom32oFPM1VgLKhSvoNEAJFHFlZ4yFRcRS00awO36obaNKC3iPxGP2rSTgGGBGnbASSGhraF7VcKsmj9x8DrpQZIr5ozN33vuZrnBDZr7LmNdUiTG53CXEw',
  aboutEngineeringTeam:
    'https://lh3.googleusercontent.com/aida/ALJJyrDFIx3h82-1UKGju3jIQ17Jxf8Mtj5UBdjHra0dBNCHfaGJVENOt3SEEAFYrzBkBn2YoD813AV1dajBPhuLzlFJ_DVFgxsBDAIa6gyYFOiS-2EiMjEwDfJi7w8ApLrdwJAYPJVJPHprABD89GVhTi2E9iL-6DIEZY7WorDP5LoxLtjzEb-bhlSPuvqkDGH2oGL5mFCiOdOrzlVBliR7qqVkKvST0woW7Sdq-AkYumxdPh59Z4xmvX04VbH-3N_zRg',
  serviceCivilEngineering:
    'https://lh3.googleusercontent.com/aida/ALJJyrDh7JX35kLqDYuz0-asZMIVHtHJuHYjCWY-_mnivCERB-XzG8EibmXJ9s5WZmL_uIMLhZL2_xEU3CwYl_ldPve71roCA49gJ821KJHThnhNBzo9Fdd-2wNRroa3V0wZzP_neZ9t3YfyMT-W1lPruD_PrpNetnk9GNcP4iMoH0agsNo7mGS8lQwYM_mzd-iCMdDFap8yQjhHnUAXL1XMBTj2JSpm6VN1C23P4yl7MT_J5ijoWpICjCLEQkVMO73GSsMI11E',
  serviceArchitecture:
    'https://lh3.googleusercontent.com/aida/ALJJyrCTqmpSjleQXCsBvdsPN2hCG2pITvb0I7-nuYqh5TgDXm_DqUbE5JKEPkFQ1rRagKh0E0Qm0IzOXJZbLAoGenK4ZlVGApNbgTrqQ-2sLLldFhzdgC-5wr89ZjXnx501mmzawfi3LHAh2RnTR48rWafpge2lCO18Q3bsNpQ_Eznicoc_-LDunBToj8fEdCwPPtvYnxcbyiesnT_tzWSSsi-4ge_VoGR1bVKBECXI05_F9vvEvNCwnB8zR-ZNeGqD',
  serviceSteelStructure:
    'https://lh3.googleusercontent.com/aida/ALJJyrD26DbwTzp-cdsb_UUDtpnatfmtcGK6TYOOOn74pqqFIaZtWt5vySp3daG9ytH-6LZjr5g6M0DpYWpZ8g49TpNk3DFRGex6CN4HLm829IWRVtq0ulZsmuIgdIl5tbGpwdai4DA7Cj5SF_MxLcZ14jZEOLtzhIrq5WGzxRGbagOIZ9ZQsm9LRasjtzMw6gzuQ1yUjWXdjWrnk7bI-HQ_CJB9LIYr0oM6cx7_QmZljJ9DuXB5V2GteZCBDXK_sC6SnQOQ',
  serviceExpertise:
    'https://lh3.googleusercontent.com/aida/ALJJyrDrERAuxu_vcTT3UERXl0l-U4X1l8Jk4i9OOrCuy2G2gHrj8obQ-o-F7chPwcuAkuE8uWKPF74PBG__VyL8Vq-RCsLFG536X52pkbiQE1_iTrL8n9WX_yqRuuTy4C-Shcyz_4-QKpiDnkSItDZnEa5rwtmnweJ0SBtjxNKwvChwhljZmf4olfMCWhkf_HZOmzzSbPkW6brW9sJKam0_wGphmN73XDAtSDPVwqdExOkGsUty4dc3WidBbh4',
  serviceSupervision:
    'https://lh3.googleusercontent.com/aida/ALJJyrCQzTrP0lFSe_FAjXw-_hbnzxhl3qFhi64oIHYkddK7mV3vB_C8mx0HLo4Fp_0_njv3qKPyXidqWIEsSTwD1THXDn34jRIXVi37ikK5IHC80wwxf7kYuZ97qBO7_IotBbTvqZAod3-3BoYnihU43U293sJRDJc7D9cBXhdhS6IN5SLSUNAIbfEgeBh5V8aDCUHcZs6LRtU_0nBR0FtGhcX0IxGhuWb3MfhFbF0yMdSODUPbIWDUhq3w3Z76Khs',
  serviceTceConstruction:
    'https://lh3.googleusercontent.com/aida/ALJJyrAQQFfsGB-SJrkgqjjksAnBP6ahhTX2cgiKqnJUnwOTJnxm1x62KfrbelGjR-M1Q-MfjVEuphkoPooep-9L0CAlkEgfk3kOmhSLU_rwqu12mKGqEzFYWaUTpc_eqj3-jUXgFfCLaC0w7lZ9mvN8-k23qzXHKEwMM7fZBeEBpilauSq_Y3nwMjs6-dTNpFe4fjNxgFrXp-OMBkaAejpzh4GiAAFTUTG9X5SQUpl1fptooOpbAnA6QJ9V35TE0HkeKonjMQ',
  expertiseBlueprints:
    'https://lh3.googleusercontent.com/aida/ALJJyrCPx9spwXRX9c8MmoZbflCNccr6xahNq-0F2lEPECnIbx44Yzzuxqc5ZV85wWxkc76fnKjR9TPuBv5I0bacJkAzBIo0WOoX2wRIpRvpunV8IpBBsJoaXpoo5oxPN3y6Dm3-DmwDc76DGBzH-O5PE0RFZvAVYgz7GJU-5rNTj4n7y23vvIyptLe5drWZLDKJCNjHWniM1VvcEgTFndWTk36SOl8fNskV9c_zFnrn1yqLR1oNoV9Tr76aJBb91R7t',
  projectRenovation:
    'https://lh3.googleusercontent.com/aida/ALJJyrDZiz0HAtAhuuPQcNITKFsVDf8d3OmKH3GBRyJBPJHEXWaj13S0uJt_0ZW6HdbOoX7hh-_9rFMWI4L1HoFUHVQ-N-KetcbS9ETLepOAk_kR9syyFrzSsSFtYmL01nksHv-zlPziEJXktlIUeUZxGIEQMuCrBRKI2rK7w2GF06kD1_YFvcaExZNQhMK3AdzkcBFx9oFsiECvt6RRCRYjOdXG59O44FcgK0f3VxVHQVWm8ko4vnwIqNS-qgSRww',
} as const;

export interface ServiceSummaryCard {
  title: string;
  description: string;
  image: string;
  alt: string;
  route: PageRoute;
  anchor?: string;
}

export interface DetailedService {
  id: string;
  badge: string;
  quickLabel: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  bullets?: string[];
  bulletCols?: 1 | 2;
  hasCta?: boolean;
  reverseOnDesktop?: boolean;
  bgTone: 'surface' | 'low';
}

export interface ProjectItem {
  id: string;
  categoryKey: Exclude<ProjectCategoryKey, 'all'>;
  categoryLabel: string;
  title: string;
  shortDesc: string;
  modalDesc: string;
  image: string;
  alt: string;
  prestations: string[];
  contactTypeValue: string;
}

export interface SiteTranslations {
  pageTitles: Record<PageRoute, string>;
  metaDescription: string;
  navItems: Array<{ label: string; path: PageRoute }>;
  header: {
    logoAriaLabel: string;
    mainNavLabel: string;
    mobileNavLabel: string;
    ctaButton: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    langSwitcherLabel: string;
  };
  footer: {
    tagline: string;
    navTitle: string;
    domainsTitle: string;
    domainsLinks: Array<{ label: string; path: PageRoute; anchor?: string }>;
    contactTitle: string;
    address: string;
    phone: string;
    email: string;
    ctaLink: string;
    copyright: string;
    credit: string;
  };
  home: {
    heroImageAlt: string;
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    aboutEyebrow: string;
    aboutTitle: string;
    aboutBody: string;
    aboutCta: string;
    aboutImageAlt: string;
    servicesEyebrow: string;
    servicesTitle: string;
    servicesAllLink: string;
    servicesReadMore: string;
    serviceCards: ServiceSummaryCard[];
    approachEyebrow: string;
    approachTitle: string;
    approachSteps: Array<{ num: string; title: string; description: string }>;
    galleryEyebrow: string;
    galleryTitle: string;
    gallerySubtitle: string;
    galleryAllLink: string;
    galleryCardAction: string;
    galleryItems: Array<{
      category: string;
      title: string;
      description: string;
      image: string;
      alt: string;
    }>;
    whyEyebrow: string;
    whyTitle: string;
    whySubtitle: string;
    whyItems: Array<{ icon: string; title: string; description: string }>;
    whyHighlight: { icon: string; title: string; description: string };
    finalCtaTitle: string;
    finalCtaSubtitle: string;
    finalCtaButton: string;
  };
  about: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroImageAlt: string;
    identityEyebrow: string;
    identityTitle: string;
    identityPara1: string;
    identityPara2: string;
    visionTitle: string;
    visionBody: string;
    approachTitle: string;
    approachBody: string;
    domainsEyebrow: string;
    domainsTitle: string;
    domainsList: Array<{ title: string; description: string }>;
    qualityImageAlt: string;
    qualityEyebrow: string;
    qualityTitle: string;
    qualityBody: string;
    qualityPrimaryCta: string;
    qualitySecondaryCta: string;
  };
  services: {
    headerEyebrow: string;
    headerTitle: string;
    headerSubtitle: string;
    ctaQuote: string;
    list: DetailedService[];
  };
  projects: {
    headerEyebrow: string;
    headerTitle: string;
    headerSubtitle: string;
    filterTablistLabel: string;
    categoryLabels: Record<ProjectCategoryKey, string>;
    cardAction: string;
    modalCloseLabel: string;
    modalPrestationsTitle: string;
    modalCta: string;
    items: ProjectItem[];
  };
  expertise: {
    heroImageAlt: string;
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    pillars: Array<{ icon: string; title: string; description: string }>;
    splitImageAlt: string;
    splitEyebrow: string;
    splitTitle: string;
    splitBody: string;
    splitCta: string;
  };
  contact: {
    headerEyebrow: string;
    headerTitle: string;
    headerSubtitle: string;
    formTitle: string;
    formRequiredNote: string;
    successTitle: string;
    successBodyPrefix: string;
    successBodyMiddle: string;
    successBodySuffix: string;
    fields: {
      nameLabel: string;
      namePlaceholder: string;
      nameError: string;
      companyLabel: string;
      companyPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      emailError: string;
      phoneLabel: string;
      phonePlaceholder: string;
      phoneError: string;
      typeLabel: string;
      typePlaceholder: string;
      typeError: string;
      messageLabel: string;
      messagePlaceholder: string;
      messageError: string;
    };
    projectTypeOptions: Array<{ value: string; label: string }>;
    submitButton: string;
    infoTitle: string;
    infoSubtitle: string;
    infoItems: {
      addressLabel: string;
      addressValue: string;
      phoneLabel: string;
      phoneValue: string;
      emailLabel: string;
      emailValue: string;
      hoursLabel: string;
      hoursValue: string;
    };
  };
}

export const TRANSLATIONS: Record<Lang, SiteTranslations> = {
  fr: {
    pageTitles: {
      '/': "Accueil — TAM CONSTRUCTION | Bureau d'Études Techniques & Réalisation TCE",
      '/a-propos': "À propos — TAM CONSTRUCTION | Bureau d'Études Techniques & Réalisation TCE",
      '/nos-services': "Nos services — TAM CONSTRUCTION | Bureau d'Études Techniques & Réalisation TCE",
      '/nos-realisations':
        "Nos réalisations — TAM CONSTRUCTION | Bureau d'Études Techniques & Réalisation TCE",
      '/expertise': "Expertise — TAM CONSTRUCTION | Bureau d'Études Techniques & Réalisation TCE",
      '/contact': "Contact — TAM CONSTRUCTION | Bureau d'Études Techniques & Réalisation TCE",
    },
    metaDescription:
      "Bureau d'Études Techniques, Expertise et Entreprise de Réalisation Tous Corps d'État en Algérie.",
    navItems: [
      { label: 'Accueil', path: '/' },
      { label: 'À propos', path: '/a-propos' },
      { label: 'Nos services', path: '/nos-services' },
      { label: 'Nos réalisations', path: '/nos-realisations' },
      { label: 'Expertise', path: '/expertise' },
      { label: 'Contact', path: '/contact' },
    ],
    header: {
      logoAriaLabel: 'TAM CONSTRUCTION — Accueil',
      mainNavLabel: 'Navigation principale',
      mobileNavLabel: 'Navigation mobile',
      ctaButton: 'Demander un devis',
      openMenuLabel: 'Ouvrir le menu',
      closeMenuLabel: 'Fermer le menu',
      langSwitcherLabel: 'Choisir la langue',
    },
    footer: {
      tagline:
        "Bureau d'Études Techniques et Expertise — Entreprise de Réalisations Tous Corps d'État en Algérie.",
      navTitle: 'Navigation',
      domainsTitle: 'Domaines clés',
      domainsLinks: [
        {
          label: 'Études techniques & génie civil',
          path: '/nos-services',
          anchor: 'etudes-genie-civil',
        },
        {
          label: 'Architecture et conception',
          path: '/nos-services',
          anchor: 'architecture-conception',
        },
        { label: 'Expertise technique', path: '/nos-services', anchor: 'expertise-technique' },
        {
          label: 'Suivi et contrôle des travaux',
          path: '/nos-services',
          anchor: 'suivi-controle',
        },
        {
          label: "Réalisation tous corps d'état",
          path: '/nos-services',
          anchor: 'realisation-tce',
        },
      ],
      contactTitle: 'Coordonnées',
      address: 'Algérie — [Adresse du siège à compléter]',
      phone: '[Téléphone à compléter]',
      email: '[Email de contact à compléter]',
      ctaLink: 'Demander un devis',
      copyright: '© TAM CONSTRUCTION — Tous droits réservés.',
      credit: 'Concept de site corporate préparé par BITA Agency',
    },
    home: {
      heroImageAlt: 'Ouvrage architectural moderne en béton et verre en Algérie',
      heroEyebrow: "Bureau d'Études Techniques & Réalisation TCE",
      heroTitle: 'Construire avec précision. Réaliser avec confiance.',
      heroSubtitle:
        "Votre partenaire en études techniques, expertise et réalisation de projets de construction tous corps d'état.",
      heroPrimaryCta: 'Découvrir nos services',
      heroSecondaryCta: 'Discuter de votre projet',
      aboutEyebrow: 'Présentation',
      aboutTitle: 'Une expertise technique au service de vos projets.',
      aboutBody:
        "TAM CONSTRUCTION accompagne les projets de construction à travers les études techniques, l'expertise et les travaux de réalisation, avec une approche axée sur la rigueur, la qualité et la maîtrise technique.",
      aboutCta: "Découvrir l'entreprise",
      aboutImageAlt: 'Ingénieurs et architectes consultant des plans techniques sur chantier',
      servicesEyebrow: 'Pôles de compétences',
      servicesTitle: "Nos domaines d'intervention",
      servicesAllLink: 'Tous nos services',
      servicesReadMore: 'En savoir plus',
      serviceCards: [
        {
          title: 'Études techniques et génie civil',
          description:
            "Calculs de structures, études de stabilité et dimensionnement d'ouvrages en béton armé ou charpente métallique.",
          image: IMAGES.serviceCivilEngineering,
          alt: 'Études techniques et génie civil',
          route: '/nos-services',
          anchor: 'etudes-genie-civil',
        },
        {
          title: 'Architecture et conception',
          description:
            'Conception architecturale, études de bâtiments fonctionnels et préparation complète des dossiers techniques.',
          image: IMAGES.serviceArchitecture,
          alt: 'Architecture et conception',
          route: '/nos-services',
          anchor: 'architecture-conception',
        },
        {
          title: 'Structures métalliques et béton armé',
          description:
            "Conception, modélisation et mise en œuvre de charpentes métalliques et d'ossatures en béton armé.",
          image: IMAGES.serviceSteelStructure,
          alt: 'Structures métalliques et béton armé',
          route: '/nos-services',
          anchor: 'etudes-genie-civil',
        },
        {
          title: 'Expertise et diagnostics techniques',
          description:
            "Constatations sur site, évaluation de l'état des ouvrages et rédaction de rapports techniques détaillés.",
          image: IMAGES.serviceExpertise,
          alt: 'Expertise et diagnostics techniques',
          route: '/expertise',
        },
        {
          title: 'Suivi et contrôle des travaux',
          description:
            "Pilotage de chantier, contrôle qualité des matériaux et vérification rigoureuse de l'avancement.",
          image: IMAGES.serviceSupervision,
          alt: 'Suivi et contrôle des travaux',
          route: '/nos-services',
          anchor: 'suivi-controle',
        },
        {
          title: "Réalisation tous corps d'état",
          description:
            'Exécution complète des travaux de gros œuvre, second œuvre et finitions dans le respect des délais.',
          image: IMAGES.serviceTceConstruction,
          alt: "Réalisation tous corps d'état",
          route: '/nos-services',
          anchor: 'realisation-tce',
        },
      ],
      approachEyebrow: 'Méthodologie',
      approachTitle: 'Notre approche',
      approachSteps: [
        {
          num: '01',
          title: 'Analyse du besoin',
          description:
            'Cadrage du programme, visite technique et définition des contraintes réglementaires et structurelles.',
        },
        {
          num: '02',
          title: 'Étude et conception',
          description:
            "Élaboration des plans d'architecture, calculs de stabilité, métrés et dossiers d'exécution.",
        },
        {
          num: '03',
          title: 'Planification et réalisation',
          description:
            "Organisation des ressources, coordination des corps d'état et exécution rigoureuse sur chantier.",
        },
        {
          num: '04',
          title: 'Suivi et contrôle',
          description:
            "Vérification continue de la qualité, rapports d'avancement et réception conforme de l'ouvrage.",
        },
      ],
      galleryEyebrow: 'Galerie illustrative',
      galleryTitle: 'Nos réalisations',
      gallerySubtitle:
        "Exemples visuels illustrant nos typologies d'intervention en études, structures et construction tous corps d'état.",
      galleryAllLink: 'Explorer la galerie',
      galleryCardAction: 'Voir le projet',
      galleryItems: [
        {
          category: 'Construction',
          title: 'Ensemble résidentiel et tertiaire',
          description:
            "Illustration de réalisation complète tous corps d'état avec façade architecturale contemporaine.",
          image: IMAGES.serviceTceConstruction,
          alt: 'Illustration de bâtiment résidentiel et tertiaire',
        },
        {
          category: 'Structures métalliques',
          title: 'Charpente métallique de grande portée',
          description:
            "Illustration d'étude de stabilité et de montage de structure acier pour bâtiment industriel.",
          image: IMAGES.serviceSteelStructure,
          alt: 'Illustration de charpente métallique',
        },
        {
          category: 'Béton armé',
          title: 'Ossature et voiles en béton armé',
          description:
            'Illustration de génie civil, dimensionnement parasismique et suivi de coulage sur chantier.',
          image: IMAGES.serviceCivilEngineering,
          alt: "Illustration d'ouvrage en béton armé",
        },
      ],
      whyEyebrow: 'Engagements',
      whyTitle: 'Pourquoi nous choisir ?',
      whySubtitle:
        "Une gouvernance technique unifiée entre le bureau d'études et le terrain, pour sécuriser chaque phase de votre investissement.",
      whyItems: [
        {
          icon: 'precision_manufacturing',
          title: 'Approche technique',
          description:
            "Décisions fondées sur l'ingénierie, le calcul et l'analyse objective des contraintes du site.",
        },
        {
          icon: 'architecture',
          title: 'Études adaptées aux projets',
          description:
            "Solutions dimensionnées sur mesure selon l'usage, le budget et les exigences réglementaires.",
        },
        {
          icon: 'hub',
          title: 'Coordination des interventions',
          description:
            "Synchronisation fluide entre conception, corps d'état techniques et exécution chantier.",
        },
        {
          icon: 'verified',
          title: 'Suivi et contrôle',
          description:
            "Contrôle qualité continu, vérifications techniques et comptes-rendus d'avancement clairs.",
        },
      ],
      whyHighlight: {
        icon: 'handshake',
        title: 'Accompagnement du projet',
        description:
          "Un interlocuteur technique dédié de l'avant-projet jusqu'à la livraison de l'ouvrage.",
      },
      finalCtaTitle: 'Vous avez un projet de construction ?',
      finalCtaSubtitle:
        'Échangeons sur votre projet et identifions les solutions techniques adaptées à vos besoins.',
      finalCtaButton: 'Contactez-nous',
    },
    about: {
      heroEyebrow: 'À propos de TAM CONSTRUCTION',
      heroTitle: 'Notre expertise au service de vos ambitions.',
      heroSubtitle:
        "Bureau d'Études Techniques, Expertise et Entreprise de Réalisations Tous Corps d'État opérant en Algérie.",
      heroImageAlt: "Équipe d'ingénierie et de maîtrise d'œuvre sur chantier",
      identityEyebrow: 'Identité',
      identityTitle: 'Présentation de TAM CONSTRUCTION',
      identityPara1:
        "TAM CONSTRUCTION réunit au sein d'une même structure les compétences d'un bureau d'études techniques et d'architecture ainsi que les capacités opérationnelles d'une entreprise de réalisation tous corps d'état.",
      identityPara2:
        "Cette double maîtrise nous permet d'intervenir auprès des maîtres d'ouvrage publics et privés en Algérie, depuis la phase d'analyse technique et de conception architecturale jusqu'à l'exécution complète des ouvrages, le suivi de chantier et l'expertise structurelle.",
      visionTitle: 'Notre vision',
      visionBody:
        "Chaque projet de construction exige une cohérence totale entre la conception technique, la faisabilité économique et la qualité d'exécution. Notre vision consiste à offrir aux porteurs de projets un interlocuteur rigoureux capable de traduire leurs objectifs en ouvrages durables, sûrs et conformes aux règles de l'art.",
      approachTitle: 'Notre approche professionnelle',
      approachBody:
        "Nous privilégions une méthodologie structurée : diagnostic préalable, études de stabilité et d'exécution détaillées, planification des travaux, contrôle des matériaux et traçabilité complète des interventions sur site.",
      domainsEyebrow: 'Savoir-faire',
      domainsTitle: "Nos domaines d'intervention",
      domainsList: [
        {
          title: 'Ingénierie & Études',
          description:
            'Études de génie civil, conception architecturale, dimensionnement béton armé et charpente métallique.',
        },
        {
          title: 'Expertise & Contrôle',
          description:
            'Diagnostics structurels, rapports techniques, suivi de chantier, métrés et études de prix.',
        },
        {
          title: 'Réalisation TCE',
          description:
            "Exécution de bâtiments résidentiels, tertiaires et industriels tous corps d'état.",
        },
      ],
      qualityImageAlt: 'Structure en béton armé et contrôle qualité',
      qualityEyebrow: 'Exigence technique',
      qualityTitle: 'Notre engagement envers la qualité',
      qualityBody:
        "La qualité d'un ouvrage se construit dès la note de calcul et se vérifie à chaque étape du chantier. Nous veillons à la conformité des plans d'exécution, au respect des normes techniques en vigueur et à la coordination rigoureuse des équipes sur le terrain.",
      qualityPrimaryCta: 'Découvrir nos services',
      qualitySecondaryCta: 'Contactez-nous',
    },
    services: {
      headerEyebrow: 'Offre technique & opérationnelle',
      headerTitle: "Nos services d'ingénierie, d'expertise et de réalisation",
      headerSubtitle:
        'Six pôles complémentaires pour concevoir, calculer, contrôler et bâtir vos ouvrages avec rigueur.',
      ctaQuote: 'Demander un devis',
      list: [
        {
          id: 'etudes-genie-civil',
          badge: 'Service 01',
          quickLabel: '01. Génie civil',
          title: 'Études techniques et génie civil',
          description:
            "Modélisation, notes de calcul et plans d'exécution garantissant la sécurité structurale et la durabilité de vos constructions.",
          image: IMAGES.serviceCivilEngineering,
          alt: 'Ouvrage en béton armé et génie civil',
          bullets: [
            'Études de structures',
            'Études de stabilité',
            'Études des ouvrages en béton armé',
            'Études des structures métalliques',
          ],
          bulletCols: 2,
          reverseOnDesktop: false,
          bgTone: 'surface',
        },
        {
          id: 'architecture-conception',
          badge: 'Service 02',
          quickLabel: '02. Architecture',
          title: 'Architecture et conception',
          description:
            "Traduction spatiale et fonctionnelle de votre programme en dossiers complets, prêts pour l'instruction et la mise en chantier.",
          image: IMAGES.serviceArchitecture,
          alt: 'Façade architecturale contemporaine',
          bullets: [
            'Conception architecturale',
            'Études de bâtiments',
            'Préparation des dossiers techniques',
          ],
          bulletCols: 1,
          reverseOnDesktop: true,
          bgTone: 'low',
        },
        {
          id: 'expertise-technique',
          badge: 'Service 03',
          quickLabel: '03. Expertise',
          title: 'Expertise technique',
          description:
            'Analyse approfondie des ouvrages existants ou sinistrés pour éclairer vos décisions de réhabilitation, de renforcement ou de conformité.',
          image: IMAGES.serviceExpertise,
          alt: 'Ingénieur réalisant une expertise technique sur chantier',
          bullets: [
            'Diagnostics techniques',
            'Constatations et expertises',
            'Rapports techniques',
            "Évaluation de l'état des ouvrages",
          ],
          bulletCols: 2,
          reverseOnDesktop: false,
          bgTone: 'surface',
        },
        {
          id: 'suivi-controle',
          badge: 'Service 04',
          quickLabel: '04. Suivi & contrôle',
          title: 'Suivi et contrôle des travaux',
          description:
            "Présence terrain continue pour garantir la conformité d'exécution par rapport aux plans approuvés et aux prescriptions techniques.",
          image: IMAGES.serviceSupervision,
          alt: 'Suivi et contrôle des travaux sur chantier',
          bullets: [
            'Suivi de chantier',
            'Contrôle de la qualité',
            "Vérification de l'avancement",
            'Rapports de suivi',
          ],
          bulletCols: 2,
          reverseOnDesktop: true,
          bgTone: 'low',
        },
        {
          id: 'etudes-prix',
          badge: 'Service 05',
          quickLabel: '05. Études de prix',
          title: 'Études de prix et métrés',
          description:
            "Chiffrage précis et transparent des quantités et coûts de construction pour maîtriser l'enveloppe financière de votre opération.",
          image: IMAGES.expertiseBlueprints,
          alt: 'Plans techniques, métrés et études de prix',
          bullets: ['Métré', 'Quantitatifs', 'Devis estimatifs', 'Études de prix'],
          bulletCols: 2,
          reverseOnDesktop: false,
          bgTone: 'surface',
        },
        {
          id: 'realisation-tce',
          badge: 'Service 06',
          quickLabel: '06. Réalisation TCE',
          title: "Réalisation tous corps d'état",
          description:
            "Exécution intégrale de vos projets de bâtiment et de génie civil : terrassement, gros œuvre, charpente, maçonnerie, corps d'état techniques et finitions soignées.",
          image: IMAGES.serviceTceConstruction,
          alt: "Réalisation tous corps d'état",
          hasCta: true,
          reverseOnDesktop: true,
          bgTone: 'low',
        },
      ],
    },
    projects: {
      headerEyebrow: 'Portfolio illustratif',
      headerTitle: 'Nos réalisations',
      headerSubtitle:
        "Galerie de démonstration présentant les typologies d'ouvrages couvertes par TAM CONSTRUCTION. Ces fiches servent d'exemples illustratifs en attente de vos références photographiques officielles.",
      filterTablistLabel: 'Filtrer par catégorie de projet',
      categoryLabels: {
        all: 'Tous',
        Construction: 'Construction',
        'Structures métalliques': 'Structures métalliques',
        'Béton armé': 'Béton armé',
        Architecture: 'Architecture',
        'Études techniques': 'Études techniques',
        Rénovation: 'Rénovation',
      },
      cardAction: 'Consulter la fiche',
      modalCloseLabel: 'Fermer les détails du projet',
      modalPrestationsTitle: 'Prestations illustrées :',
      modalCta: "Discuter d'un projet similaire",
      items: [
        {
          id: 'ensemble-residentiel-commercial',
          categoryKey: 'Construction',
          categoryLabel: 'Construction',
          title: 'Ensemble résidentiel et commercial (Illustration)',
          shortDesc:
            "Exemple de réalisation tous corps d'état intégrant gros œuvre, façade architecturale et aménagements intérieurs.",
          modalDesc:
            "Illustration de démonstration représentant un programme mixte résidentiel et tertiaire réalisé en tous corps d'état : terrassement, infrastructure en béton armé, enveloppe et finitions.",
          image: IMAGES.serviceTceConstruction,
          alt: "Illustration d'ensemble résidentiel et commercial",
          prestations: [
            "Étude d'exécution TCE",
            'Gros œuvre et maçonnerie',
            "Coordination des corps d'état techniques",
          ],
          contactTypeValue: 'tce',
        },
        {
          id: 'charpente-metallique-grande-portee',
          categoryKey: 'Structures métalliques',
          categoryLabel: 'Structures métalliques',
          title: 'Charpente métallique de grande portée (Illustration)',
          shortDesc:
            'Exemple d’ouvrage industriel ou logistique avec calcul de stabilité et assemblage de charpente acier.',
          modalDesc:
            'Illustration de démonstration pour un bâtiment à ossature métallique : dimensionnement des portiques, assemblages boulonnés et contrôle de montage.',
          image: IMAGES.serviceSteelStructure,
          alt: 'Illustration de charpente métallique industrielle',
          prestations: [
            'Note de calcul charpente acier',
            "Plans d'atelier et de pose",
            'Contrôle de conformité',
          ],
          contactTypeValue: 'etudes',
        },
        {
          id: 'ossature-voiles-beton-arme',
          categoryKey: 'Béton armé',
          categoryLabel: 'Béton armé',
          title: 'Ossature et voiles en béton armé (Illustration)',
          shortDesc:
            'Exemple d’infrastructure et superstructure en béton armé conçue selon les exigences parasismiques.',
          modalDesc:
            "Illustration de démonstration portant sur la conception structurale et la réalisation d'une ossature poteaux-poutres et voiles en béton armé.",
          image: IMAGES.serviceCivilEngineering,
          alt: 'Illustration de structure en béton armé',
          prestations: [
            'Modélisation sismique',
            'Plans de ferraillage et coffrage',
            'Suivi des essais béton',
          ],
          contactTypeValue: 'etudes',
        },
        {
          id: 'siege-administratif-bureaux',
          categoryKey: 'Architecture',
          categoryLabel: 'Architecture',
          title: 'Siège administratif et bureaux (Illustration)',
          shortDesc:
            'Exemple de conception architecturale contemporaine optimisant la lumière naturelle et la fonctionnalité.',
          modalDesc:
            'Illustration de démonstration pour un bâtiment tertiaire : esquisse architecturale, aménagement des plateaux et préparation du dossier technique.',
          image: IMAGES.serviceArchitecture,
          alt: 'Illustration de bâtiment tertiaire',
          prestations: [
            'Conception architecturale',
            "Dossier de permis et exécution",
            'Synthèse technique',
          ],
          contactTypeValue: 'architecture',
        },
        {
          id: 'dossier-technique-metres',
          categoryKey: 'Études techniques',
          categoryLabel: 'Études techniques',
          title: 'Dossier technique et métrés complets (Illustration)',
          shortDesc:
            "Exemple d'ingénierie d'avant-projet incluant notes de calcul, plans d'exécution et devis quantitatif.",
          modalDesc:
            "Illustration de démonstration pour une mission complète de bureau d'études : calcul de structure, cahier des prescriptions et estimation financière.",
          image: IMAGES.expertiseBlueprints,
          alt: 'Illustration de plans et études techniques',
          prestations: ['Études de stabilité', 'Métrés et quantitatifs', 'Devis estimatif'],
          contactTypeValue: 'metres',
        },
        {
          id: 'rehabilitation-batiment-urbain',
          categoryKey: 'Rénovation',
          categoryLabel: 'Rénovation',
          title: 'Réhabilitation de bâtiment urbain (Illustration)',
          shortDesc:
            "Exemple de diagnostic structurel, renforcement et modernisation complète de façade et d'espaces.",
          modalDesc:
            "Illustration de démonstration pour une opération de réhabilitation : diagnostic préalable de l'existant, confortement et réfection tous corps d'état.",
          image: IMAGES.projectRenovation,
          alt: 'Illustration de réhabilitation et rénovation',
          prestations: [
            "Diagnostic de l'existant",
            "Rapport d'expertise",
            'Travaux de rénovation TCE',
          ],
          contactTypeValue: 'expertise',
        },
      ],
    },
    expertise: {
      heroImageAlt: "Plans techniques et dessins d'ingénierie",
      heroEyebrow: 'Ingénierie & Diagnostics',
      heroTitle: 'La maîtrise technique à chaque étape du projet.',
      heroSubtitle:
        'De la vérification de la stabilité des structures à la rédaction de rapports techniques circonstanciés, TAM CONSTRUCTION sécurise vos ouvrages.',
      pillars: [
        {
          icon: 'domain',
          title: 'Expertise technique des bâtiments',
          description:
            'Inspection complète du bâti existant, analyse des désordres apparents ou structurels et préconisations techniques adaptées.',
        },
        {
          icon: 'calculate',
          title: 'Études de stabilité',
          description:
            "Modélisation des charges permanentes, d'exploitation et sismiques pour valider la tenue des ouvrages en béton armé ou acier.",
        },
        {
          icon: 'biotech',
          title: 'Diagnostic des structures',
          description:
            'Évaluation de la capacité portante, relevés techniques et identification des causes de fissuration, tassement ou dégradation.',
        },
        {
          icon: 'description',
          title: 'Rapports techniques',
          description:
            'Élaboration de rapports structurés, documentés par des constatations précises, des schémas et des solutions correctives.',
        },
        {
          icon: 'fact_check',
          title: 'Contrôle des travaux',
          description:
            "Vérification de la conformité d'exécution sur chantier, contrôle du ferraillage, des coffrages et de la mise en œuvre.",
        },
        {
          icon: 'folder_open',
          title: 'Études et dossiers techniques',
          description:
            "Constitution complète des dossiers d'exécution, cahiers des charges techniques et pièces graphiques réglementaires.",
        },
      ],
      splitImageAlt: "Inspection technique d'un ouvrage",
      splitEyebrow: 'Accompagnement décisionnel',
      splitTitle: 'Des constatations objectives pour sécuriser vos décisions',
      splitBody:
        "Qu'il s'agisse d'évaluer la faisabilité d'une surélévation, d'auditer un ouvrage existant avant acquisition ou de superviser la qualité d'un chantier en cours, notre pôle expertise délivre des analyses claires et exploitables.",
      splitCta: 'Solliciter une expertise',
    },
    contact: {
      headerEyebrow: 'Contact & Devis',
      headerTitle: 'Parlons de votre prochain projet.',
      headerSubtitle:
        "Transmettez-nous les grandes lignes de votre besoin pour une étude technique, une mission d'expertise ou une réalisation tous corps d'état.",
      formTitle: 'Formulaire de demande',
      formRequiredNote: "Les champs marqués d'un astérisque (*) sont obligatoires.",
      successTitle: 'Demande enregistrée avec succès',
      successBodyPrefix: 'Merci ',
      successBodyMiddle: '. Votre demande concernant « ',
      successBodySuffix: ' » a bien été prise en compte par notre équipe technique.',
      fields: {
        nameLabel: 'Nom complet *',
        namePlaceholder: 'Votre nom et prénom',
        nameError: 'Veuillez renseigner votre nom.',
        companyLabel: 'Entreprise / Organisme',
        companyPlaceholder: 'Raison sociale',
        emailLabel: 'E-mail *',
        emailPlaceholder: 'contact@entreprise.dz',
        emailError: 'Veuillez saisir une adresse e-mail valide.',
        phoneLabel: 'Téléphone *',
        phonePlaceholder: '+213 ...',
        phoneError: 'Veuillez indiquer un numéro de téléphone.',
        typeLabel: 'Type de projet *',
        typePlaceholder: 'Sélectionnez un domaine',
        typeError: 'Veuillez sélectionner un type de projet.',
        messageLabel: 'Message *',
        messagePlaceholder: 'Décrivez votre projet, sa localisation et vos objectifs...',
        messageError: 'Veuillez décrire votre besoin.',
      },
      projectTypeOptions: [
        { value: 'etudes', label: 'Études techniques et génie civil' },
        { value: 'architecture', label: 'Architecture et conception' },
        { value: 'expertise', label: 'Expertise et diagnostic technique' },
        { value: 'suivi', label: 'Suivi et contrôle des travaux' },
        { value: 'metres', label: 'Études de prix et métrés' },
        { value: 'tce', label: "Réalisation tous corps d'état" },
      ],
      submitButton: 'Envoyer ma demande',
      infoTitle: 'Informations de contact',
      infoSubtitle:
        'Champs prévus pour accueillir les coordonnées officielles vérifiées de TAM CONSTRUCTION.',
      infoItems: {
        addressLabel: 'Adresse',
        addressValue: '[Adresse complète du bureau / siège en Algérie à insérer]',
        phoneLabel: 'Téléphone',
        phoneValue: '[Numéro de téléphone officiel à insérer]',
        emailLabel: 'Courrier électronique',
        emailValue: '[Adresse e-mail professionnelle à insérer]',
        hoursLabel: "Horaires d'ouverture",
        hoursValue: '[Jours et horaires de réception à insérer]',
      },
    },
  },
  ar: {
    pageTitles: {
      '/': 'الرئيسية — TAM CONSTRUCTION | مكتب الدراسات التقنية والإنجاز الشامل TCE',
      '/a-propos': 'من نحن — TAM CONSTRUCTION | مكتب الدراسات التقنية والإنجاز الشامل TCE',
      '/nos-services': 'خدماتنا — TAM CONSTRUCTION | مكتب الدراسات التقنية والإنجاز الشامل TCE',
      '/nos-realisations':
        'إنجازاتنا — TAM CONSTRUCTION | مكتب الدراسات التقنية والإنجاز الشامل TCE',
      '/expertise': 'الخبرة — TAM CONSTRUCTION | مكتب الدراسات التقنية والإنجاز الشامل TCE',
      '/contact': 'اتصل بنا — TAM CONSTRUCTION | مكتب الدراسات التقنية والإنجاز الشامل TCE',
    },
    metaDescription:
      'مكتب الدراسات التقنية والخبرة، ومؤسسة إنجاز مشاريع البناء لجميع الأشغال (TCE) في الجزائر.',
    navItems: [
      { label: 'الرئيسية', path: '/' },
      { label: 'من نحن', path: '/a-propos' },
      { label: 'خدماتنا', path: '/nos-services' },
      { label: 'إنجازاتنا', path: '/nos-realisations' },
      { label: 'الخبرة', path: '/expertise' },
      { label: 'اتصل بنا', path: '/contact' },
    ],
    header: {
      logoAriaLabel: 'TAM CONSTRUCTION — الرئيسية',
      mainNavLabel: 'التصفح الرئيسي',
      mobileNavLabel: 'التصفح عبر الهاتف',
      ctaButton: 'طلب عرض سعر',
      openMenuLabel: 'فتح القائمة',
      closeMenuLabel: 'إغلاق القائمة',
      langSwitcherLabel: 'اختيار اللغة',
    },
    footer: {
      tagline:
        'مكتب الدراسات التقنية والخبرة — مؤسسة إنجاز مشاريع البناء لجميع الأشغال (TCE) في الجزائر.',
      navTitle: 'التصفح',
      domainsTitle: 'المجالات الرئيسية',
      domainsLinks: [
        {
          label: 'الدراسات التقنية والهندسة المدنية',
          path: '/nos-services',
          anchor: 'etudes-genie-civil',
        },
        {
          label: 'الهندسة المعمارية والتصميم',
          path: '/nos-services',
          anchor: 'architecture-conception',
        },
        { label: 'الخبرة التقنية', path: '/nos-services', anchor: 'expertise-technique' },
        {
          label: 'متابعة ومراقبة الأشغال',
          path: '/nos-services',
          anchor: 'suivi-controle',
        },
        {
          label: 'الإنجاز لجميع الأشغال (TCE)',
          path: '/nos-services',
          anchor: 'realisation-tce',
        },
      ],
      contactTitle: 'بيانات الاتصال',
      address: 'الجزائر — [يُستكمل عنوان المقر]',
      phone: '[يُستكمل رقم الهاتف]',
      email: '[يُستكمل البريد الإلكتروني]',
      ctaLink: 'طلب عرض سعر',
      copyright: '© TAM CONSTRUCTION — جميع الحقوق محفوظة.',
      credit: 'تصميم موقع مؤسسي مُعدّ من طرف BITA Agency',
    },
    home: {
      heroImageAlt: 'منشأة معمارية حديثة من الخرسانة والزجاج في الجزائر',
      heroEyebrow: 'مكتب الدراسات التقنية والإنجاز الشامل TCE',
      heroTitle: 'نبني بدقة. ونُنجز بثقة.',
      heroSubtitle:
        'شريككم الموثوق في الدراسات التقنية، الخبرة، وإنجاز مشاريع البناء لجميع الأشغال.',
      heroPrimaryCta: 'اكتشف خدماتنا',
      heroSecondaryCta: 'ناقش مشروعك',
      aboutEyebrow: 'تقديم المؤسسة',
      aboutTitle: 'خبرة تقنية متكاملة في خدمة مشاريعكم.',
      aboutBody:
        'ترافق TAM CONSTRUCTION مشاريع البناء من خلال الدراسات التقنية، الخبرة، وأشغال الإنجاز، وفق مقاربة ترتكز على الصرامة والجودة والتحكم التقني الكامل.',
      aboutCta: 'تعرّف على المؤسسة',
      aboutImageAlt: 'مهندسون ومعماريون يراجعون المخططات التقنية في الورشة',
      servicesEyebrow: 'أقطاب الكفاءة',
      servicesTitle: 'مجالات تدخلنا',
      servicesAllLink: 'جميع خدماتنا',
      servicesReadMore: 'اقرأ المزيد',
      serviceCards: [
        {
          title: 'الدراسات التقنية والهندسة المدنية',
          description:
            'حسابات الهياكل، دراسات الثبات، وتصميم المنشآت بالخرسانة المسلحة أو الهياكل المعدنية.',
          image: IMAGES.serviceCivilEngineering,
          alt: 'الدراسات التقنية والهندسة المدنية',
          route: '/nos-services',
          anchor: 'etudes-genie-civil',
        },
        {
          title: 'الهندسة المعمارية والتصميم',
          description:
            'التصميم المعماري، دراسة المباني الوظيفية، وإعداد الملفات التقنية الكاملة.',
          image: IMAGES.serviceArchitecture,
          alt: 'الهندسة المعمارية والتصميم',
          route: '/nos-services',
          anchor: 'architecture-conception',
        },
        {
          title: 'الهياكل المعدنية والخرسانة المسلحة',
          description:
            'تصميم ونمذجة وتنفيذ الهياكل المعدنية والأنظمة الإنشائية بالخرسانة المسلحة.',
          image: IMAGES.serviceSteelStructure,
          alt: 'الهياكل المعدنية والخرسانة المسلحة',
          route: '/nos-services',
          anchor: 'etudes-genie-civil',
        },
        {
          title: 'الخبرة والتشخيصات التقنية',
          description:
            'المعاينة الميدانية، تقييم حالة المنشآت، وإعداد التقارير التقنية المفصلة.',
          image: IMAGES.serviceExpertise,
          alt: 'الخبرة والتشخيصات التقنية',
          route: '/expertise',
        },
        {
          title: 'متابعة ومراقبة الأشغال',
          description:
            'قيادة الورشات، مراقبة جودة المواد، والتحقق الصارم من تقدم الأشغال.',
          image: IMAGES.serviceSupervision,
          alt: 'متابعة ومراقبة الأشغال',
          route: '/nos-services',
          anchor: 'suivi-controle',
        },
        {
          title: 'الإنجاز لجميع الأشغال (TCE)',
          description:
            'التنفيذ الكامل لأشغال البناء الكبرى والثانوية والتشطيبات مع احترام الآجال.',
          image: IMAGES.serviceTceConstruction,
          alt: 'الإنجاز لجميع الأشغال',
          route: '/nos-services',
          anchor: 'realisation-tce',
        },
      ],
      approachEyebrow: 'المنهجية',
      approachTitle: 'منهجيتنا',
      approachSteps: [
        {
          num: '01',
          title: 'تحليل الاحتياجات',
          description:
            'ضبط البرنامج، الزيارة التقنية للموقع، وتحديد المتطلبات التنظيمية والهيكلية.',
        },
        {
          num: '02',
          title: 'الدراسة والتصميم',
          description:
            'إعداد المخططات المعمارية، حسابات الثبات، الكشوف الكمية، وملفات التنفيذ.',
        },
        {
          num: '03',
          title: 'التخطيط والإنجاز',
          description:
            'تنظيم الموارد، التنسيق بين مختلف التخصصات، والتنفيذ الدقيق في الميدان.',
        },
        {
          num: '04',
          title: 'المتابعة والمراقبة',
          description:
            'المراقبة المستمرة للجودة، تقارير التقدم، والاستلام المطابق للمنشأة.',
        },
      ],
      galleryEyebrow: 'معرض توضيحي',
      galleryTitle: 'إنجازاتنا',
      gallerySubtitle:
        'نماذج مرئية توضح مجالات تدخلنا في الدراسات، الهياكل، والبناء لجميع الأشغال.',
      galleryAllLink: 'استكشف المعرض',
      galleryCardAction: 'عرض المشروع',
      galleryItems: [
        {
          category: 'البناء',
          title: 'مجمع سكني وتجاري',
          description:
            'نموذج لإنجاز متكامل لجميع الأشغال يجمع بين الهيكل الأساسي والواجهة المعمارية الحديثة.',
          image: IMAGES.serviceTceConstruction,
          alt: 'نموذج مبنى سكني وتجاري',
        },
        {
          category: 'الهياكل المعدنية',
          title: 'هيكل معدني بفضاء واسع',
          description:
            'نموذج لدراسة الثبات وتركيب الهياكل الفولاذية للمباني الصناعية واللوجستية.',
          image: IMAGES.serviceSteelStructure,
          alt: 'نموذج هيكل معدني',
        },
        {
          category: 'الخرسانة المسلحة',
          title: 'هيكل وجدران من الخرسانة المسلحة',
          description:
            'نموذج للهندسة المدنية، التصميم المقاوم للزلازل، ومتابعة صب الخرسانة في الورشة.',
          image: IMAGES.serviceCivilEngineering,
          alt: 'نموذج منشأة بالخرسانة المسلحة',
        },
      ],
      whyEyebrow: 'التزاماتنا',
      whyTitle: 'لماذا تختارنا؟',
      whySubtitle:
        'إشراف تقني موحد يربط بين مكتب الدراسات والميدان، لتأمين كل مرحلة من مراحل استثماركم.',
      whyItems: [
        {
          icon: 'precision_manufacturing',
          title: 'مقاربة تقنية دقيقة',
          description:
            'قرارات مبنية على الهندسة والحسابات والتحليل الموضوعي لمعطيات الموقع.',
        },
        {
          icon: 'architecture',
          title: 'دراسات مكيّفة حسب المشروع',
          description:
            'حلول مصممة خصيصًا وفق طبيعة الاستعمال والميزانية والمتطلبات التنظيمية.',
        },
        {
          icon: 'hub',
          title: 'تنسيق متكامل للتدخلات',
          description:
            'انسجام سلس بين التصميم، التخصصات التقنية، والتنفيذ الميداني في الورشة.',
        },
        {
          icon: 'verified',
          title: 'المتابعة والمراقبة',
          description:
            'مراقبة مستمرة للجودة، فحوصات تقنية، وتقارير واضحة لتقدم الأشغال.',
        },
      ],
      whyHighlight: {
        icon: 'handshake',
        title: 'مرافقة المشروع',
        description:
          'مخاطب تقني مخصص يرافقكم من مرحلة الدراسة الأولية إلى غاية تسليم المشروع.',
      },
      finalCtaTitle: 'هل لديكم مشروع بناء؟',
      finalCtaSubtitle:
        'تواصلوا معنا لمناقشة مشروعكم وتحديد الحلول التقنية الأنسب لاحتياجاتكم.',
      finalCtaButton: 'تواصل معنا',
    },
    about: {
      heroEyebrow: 'حول TAM CONSTRUCTION',
      heroTitle: 'خبرتنا التقنية في خدمة طموحاتكم.',
      heroSubtitle:
        'مكتب دراسات تقنية وخبرة، ومؤسسة إنجاز لجميع أشغال البناء (TCE) تنشط في الجزائر.',
      heroImageAlt: 'فريق الهندسة والإشراف التقني في الورشة',
      identityEyebrow: 'الهوية',
      identityTitle: 'تقديم TAM CONSTRUCTION',
      identityPara1:
        'تجمع TAM CONSTRUCTION ضمن بنية واحدة كفاءات مكتب الدراسات التقنية والهندسة المعمارية، إلى جانب القدرات العملية لمؤسسة إنجاز لجميع أشغال البناء.',
      identityPara2:
        'يتيح لنا هذا التكامل المزدوج مرافقة أصحاب المشاريع العموميين والخواص في الجزائر، انطلاقًا من مرحلة التحليل التقني والتصميم المعماري وصولًا إلى التنفيذ الشامل للمنشآت، متابعة الورشات، والخبرة الهيكلية.',
      visionTitle: 'رؤيتنا',
      visionBody:
        'يتطلب كل مشروع بناء انسجامًا تامًا بين التصميم التقني والجدوى الاقتصادية وجودة التنفيذ. تتمثل رؤيتنا في توفير شريك صارم لأصحاب المشاريع قادر على تحويل أهدافهم إلى منشآت متينة وآمنة ومطابقة لقواعد الفن الهندسي.',
      approachTitle: 'مقاربتنا المهنية',
      approachBody:
        'نعتمد منهجية مهيكلة: التشخيص المسبق، دراسات الثبات والتنفيذ المفصلة، تخطيط الأشغال، مراقبة المواد، والتتبع الكامل لجميع التدخلات في الموقع.',
      domainsEyebrow: 'مجالات الكفاءة',
      domainsTitle: 'مجالات تدخلنا',
      domainsList: [
        {
          title: 'الهندسة والدراسات',
          description:
            'دراسات الهندسة المدنية، التصميم المعماري، وحسابات الخرسانة المسلحة والهياكل المعدنية.',
        },
        {
          title: 'الخبرة والمراقبة',
          description:
            'التشخيصات الهيكلية، التقارير التقنية، متابعة الورشات، الكشوف الكمية ودراسات الأسعار.',
        },
        {
          title: 'الإنجاز الشامل TCE',
          description:
            'تنفيذ المباني السكنية، الإدارية والصناعية لجميع التخصصات والأشغال.',
        },
      ],
      qualityImageAlt: 'هيكل من الخرسانة المسلحة ومراقبة الجودة',
      qualityEyebrow: 'الالتزام التقني',
      qualityTitle: 'التزامنا بالجودة',
      qualityBody:
        'تُبنى جودة المنشأة انطلاقًا من مذكرات الحساب ويتم التحقق منها في كل مرحلة من مراحل الورشة. نحرص على مطابقة مخططات التنفيذ، واحترام المعايير التقنية السارية، والتنسيق الصارم بين الفرق الميدانية.',
      qualityPrimaryCta: 'اكتشف خدماتنا',
      qualitySecondaryCta: 'تواصل معنا',
    },
    services: {
      headerEyebrow: 'العرض التقني والعملياتي',
      headerTitle: 'خدماتنا في الهندسة والخبرة والإنجاز',
      headerSubtitle:
        'ستة أقطاب متكاملة لتصميم منشآتكم وحسابها ومراقبتها وتشييدها بصرامة وإتقان.',
      ctaQuote: 'طلب عرض سعر',
      list: [
        {
          id: 'etudes-genie-civil',
          badge: 'الخدمة 01',
          quickLabel: '01. الهندسة المدنية',
          title: 'الدراسات التقنية والهندسة المدنية',
          description:
            'النمذجة، مذكرات الحساب، ومخططات التنفيذ لضمان السلامة الهيكلية وديمومة منشآتكم.',
          image: IMAGES.serviceCivilEngineering,
          alt: 'منشأة بالخرسانة المسلحة والهندسة المدنية',
          bullets: [
            'دراسات الهياكل',
            'دراسات الثبات',
            'دراسات منشآت الخرسانة المسلحة',
            'دراسات الهياكل المعدنية',
          ],
          bulletCols: 2,
          reverseOnDesktop: false,
          bgTone: 'surface',
        },
        {
          id: 'architecture-conception',
          badge: 'الخدمة 02',
          quickLabel: '02. الهندسة المعمارية',
          title: 'الهندسة المعمارية والتصميم',
          description:
            'ترجمة فضائية ووظيفية لبرنامج مشروعكم في ملفات متكاملة جاهزة للدراسة والانطلاق في الإنجاز.',
          image: IMAGES.serviceArchitecture,
          alt: 'واجهة معمارية حديثة',
          bullets: [
            'التصميم المعماري',
            'دراسات المباني',
            'إعداد الملفات التقنية',
          ],
          bulletCols: 1,
          reverseOnDesktop: true,
          bgTone: 'low',
        },
        {
          id: 'expertise-technique',
          badge: 'الخدمة 03',
          quickLabel: '03. الخبرة التقنية',
          title: 'الخبرة التقنية',
          description:
            'تحليل معمق للمنشآت القائمة أو المتضررة لتوجيه قراراتكم في إعادة التأهيل أو التدعيم أو المطابقة.',
          image: IMAGES.serviceExpertise,
          alt: 'مهندس يجري خبرة تقنية في الورشة',
          bullets: [
            'التشخيصات التقنية',
            'المعاينات والخبرات',
            'التقارير التقنية',
            'تقييم حالة المنشآت',
          ],
          bulletCols: 2,
          reverseOnDesktop: false,
          bgTone: 'surface',
        },
        {
          id: 'suivi-controle',
          badge: 'الخدمة 04',
          quickLabel: '04. المتابعة والمراقبة',
          title: 'متابعة ومراقبة الأشغال',
          description:
            'تواجد ميداني مستمر لضمان مطابقة التنفيذ للمخططات المصادق عليها والمواصفات التقنية.',
          image: IMAGES.serviceSupervision,
          alt: 'متابعة ومراقبة الأشغال في الورشة',
          bullets: [
            'متابعة الورشة',
            'مراقبة الجودة',
            'التحقق من تقدم الأشغال',
            'تقارير المتابعة',
          ],
          bulletCols: 2,
          reverseOnDesktop: true,
          bgTone: 'low',
        },
        {
          id: 'etudes-prix',
          badge: 'الخدمة 05',
          quickLabel: '05. دراسات الأسعار',
          title: 'دراسات الأسعار والكشوف الكمية',
          description:
            'تقييم دقيق وشفاف للكميات وتكاليف البناء لضبط الغلاف المالي لمشروعكم.',
          image: IMAGES.expertiseBlueprints,
          alt: 'مخططات تقنية وكشوف كمية ودراسات أسعار',
          bullets: ['التمتير', 'الكشوف الكمية', 'العروض التقديرية', 'دراسات الأسعار'],
          bulletCols: 2,
          reverseOnDesktop: false,
          bgTone: 'surface',
        },
        {
          id: 'realisation-tce',
          badge: 'الخدمة 06',
          quickLabel: '06. الإنجاز الشامل TCE',
          title: 'الإنجاز لجميع الأشغال (TCE)',
          description:
            'تنفيذ شامل لمشاريع البناء والهندسة المدنية: الحفر والتهيئة، الأشغال الكبرى، الهياكل، البناء، التخصصات التقنية، والتشطيبات المتقنة.',
          image: IMAGES.serviceTceConstruction,
          alt: 'الإنجاز لجميع الأشغال',
          hasCta: true,
          reverseOnDesktop: true,
          bgTone: 'low',
        },
      ],
    },
    projects: {
      headerEyebrow: 'معرض توضيحي',
      headerTitle: 'إنجازاتنا',
      headerSubtitle:
        'معرض تعريفي يبرز مختلف أنماط المنشآت التي تغطيها TAM CONSTRUCTION. تُمثل هذه البطاقات نماذج توضيحية في انتظار إدراج مراجعكم الفوتوغرافية الرسمية.',
      filterTablistLabel: 'تصفية المشاريع حسب الفئة',
      categoryLabels: {
        all: 'الكل',
        Construction: 'البناء',
        'Structures métalliques': 'الهياكل المعدنية',
        'Béton armé': 'الخرسانة المسلحة',
        Architecture: 'الهندسة المعمارية',
        'Études techniques': 'الدراسات التقنية',
        Rénovation: 'الترميم والتأهيل',
      },
      cardAction: 'معاينة البطاقة',
      modalCloseLabel: 'إغلاق تفاصيل المشروع',
      modalPrestationsTitle: 'الخدمات الموضحة:',
      modalCta: 'مناقشة مشروع مماثل',
      items: [
        {
          id: 'ensemble-residentiel-commercial',
          categoryKey: 'Construction',
          categoryLabel: 'البناء',
          title: 'مجمع سكني وتجاري (نموذج توضيحي)',
          shortDesc:
            'مثال لإنجاز شامل لجميع الأشغال يجمع بين الأشغال الكبرى والواجهة المعمارية والتهيئة الداخلية.',
          modalDesc:
            'نموذج توضيحي لمشروع متعدد الاستعمالات سكني وإداري منجز لجميع الأشغال: التهيئة الأرضية، البنية التحتية بالخرسانة المسلحة، الغلاف الخارجي، والتشطيبات.',
          image: IMAGES.serviceTceConstruction,
          alt: 'نموذج مجمع سكني وتجاري',
          prestations: [
            'دراسة التنفيذ الشاملة TCE',
            'الأشغال الكبرى والبناء',
            'تنسيق التخصصات التقنية',
          ],
          contactTypeValue: 'tce',
        },
        {
          id: 'charpente-metallique-grande-portee',
          categoryKey: 'Structures métalliques',
          categoryLabel: 'الهياكل المعدنية',
          title: 'هيكل معدني بفضاء واسع (نموذج توضيحي)',
          shortDesc:
            'مثال لمنشأة صناعية أو لوجستية مع حسابات الثبات وتجميع الهيكل الفولاذي.',
          modalDesc:
            'نموذج توضيحي لمبنى بهيكل معدني: تصميم الإطارات الحاملة، الوصلات البراغية، ومراقبة التركيب.',
          image: IMAGES.serviceSteelStructure,
          alt: 'نموذج هيكل معدني صناعي',
          prestations: [
            'مذكرة حساب الهيكل الفولاذي',
            'مخططات الورشة والتركيب',
            'مراقبة المطابقة',
          ],
          contactTypeValue: 'etudes',
        },
        {
          id: 'ossature-voiles-beton-arme',
          categoryKey: 'Béton armé',
          categoryLabel: 'الخرسانة المسلحة',
          title: 'هيكل وجدران من الخرسانة المسلحة (نموذج توضيحي)',
          shortDesc:
            'مثال لبنية تحتية وفوقية من الخرسانة المسلحة مصممة وفق المعايير المقاومة للزلازل.',
          modalDesc:
            'نموذج توضيحي حول التصميم الإنشائي وإنجاز هيكل أعمدة وروافد وجدران حاملة من الخرسانة المسلحة.',
          image: IMAGES.serviceCivilEngineering,
          alt: 'نموذج هيكل من الخرسانة المسلحة',
          prestations: [
            'النمذجة الزلزالية',
            'مخططات التسليح والقولبة',
            'متابعة اختبارات الخرسانة',
          ],
          contactTypeValue: 'etudes',
        },
        {
          id: 'siege-administratif-bureaux',
          categoryKey: 'Architecture',
          categoryLabel: 'الهندسة المعمارية',
          title: 'مقر إداري ومكاتب (نموذج توضيحي)',
          shortDesc:
            'مثال لتصميم معماري حديث يوظف الإضاءة الطبيعية ويعزز الكفاءة الوظيفية.',
          modalDesc:
            'نموذج توضيحي لمبنى إداري: المخطط المعماري الأولي، تهيئة الطوابق، وإعداد الملف التقني.',
          image: IMAGES.serviceArchitecture,
          alt: 'نموذج مبنى إداري',
          prestations: [
            'التصميم المعماري',
            'ملف رخصة البناء والتنفيذ',
            'التنسيق التقني العام',
          ],
          contactTypeValue: 'architecture',
        },
        {
          id: 'dossier-technique-metres',
          categoryKey: 'Études techniques',
          categoryLabel: 'الدراسات التقنية',
          title: 'ملف تقني وكشوف كمية متكاملة (نموذج توضيحي)',
          shortDesc:
            'مثال لهندسة الدراسة الأولية يتضمن مذكرات الحساب ومخططات التنفيذ والكشف الكمي.',
          modalDesc:
            'نموذج توضيحي لمهمة كاملة لمكتب الدراسات: حساب الهيكل، دفتر الشروط التقنية، والتقدير المالي.',
          image: IMAGES.expertiseBlueprints,
          alt: 'نموذج مخططات ودراسات تقنية',
          prestations: ['دراسات الثبات', 'التمتير والكشوف الكمية', 'الكشف التقديري'],
          contactTypeValue: 'metres',
        },
        {
          id: 'rehabilitation-batiment-urbain',
          categoryKey: 'Rénovation',
          categoryLabel: 'الترميم والتأهيل',
          title: 'إعادة تأهيل مبنى حضري (نموذج توضيحي)',
          shortDesc:
            'مثال للتشخيص الهيكلي والتدعيم والتحديث الكامل للواجهة والفضاءات الداخلية.',
          modalDesc:
            'نموذج توضيحي لعملية إعادة تأهيل: التشخيص المسبق للمبنى القائم، التدعيم الهيكلي، وأشغال التجديد الشاملة.',
          image: IMAGES.projectRenovation,
          alt: 'نموذج ترميم وإعادة تأهيل',
          prestations: [
            'تشخيص البناء القائم',
            'تقرير الخبرة التقنية',
            'أشغال الترميم الشاملة TCE',
          ],
          contactTypeValue: 'expertise',
        },
      ],
    },
    expertise: {
      heroImageAlt: 'مخططات تقنية ورسومات هندسية',
      heroEyebrow: 'الهندسة والتشخيص',
      heroTitle: 'التحكم التقني في كل مرحلة من مراحل المشروع.',
      heroSubtitle:
        'من التحقق من ثبات الهياكل إلى تحرير التقارير التقنية المفصلة، تؤمّن TAM CONSTRUCTION منشآتكم.',
      pillars: [
        {
          icon: 'domain',
          title: 'الخبرة التقنية للمباني',
          description:
            'فحص شامل للمباني القائمة، تحليل الاختلالات الظاهرة أو الهيكلية، واقتراح الحلول التقنية المناسبة.',
        },
        {
          icon: 'calculate',
          title: 'دراسات الثبات',
          description:
            'نمذجة الأحمال الدائمة، أحمال الاستغلال، والأحمال الزلزالية للتحقق من متانة المنشآت الخرسانية أو المعدنية.',
        },
        {
          icon: 'biotech',
          title: 'تشخيص الهياكل',
          description:
            'تقييم قدرة التحمل، إجراء المعاينات والقياسات التقنية، وتحديد أسباب التشققات أو الهبوط أو التدهور.',
        },
        {
          icon: 'description',
          title: 'التقارير التقنية',
          description:
            'إعداد تقارير مهيكلة وموثقة بمعاينات دقيقة ورسومات توضيحية وحلول تصحيحية عملية.',
        },
        {
          icon: 'fact_check',
          title: 'مراقبة الأشغال',
          description:
            'التحقق من مطابقة التنفيذ في الورشة، مراقبة التسليح، القوالب، وجودة الإنجاز الميداني.',
        },
        {
          icon: 'folder_open',
          title: 'الدراسات والملفات التقنية',
          description:
            'إعداد كامل لملفات التنفيذ، دفاتر الشروط التقنية، والوثائق البيانية التنظيمية.',
        },
      ],
      splitImageAlt: 'معاينة تقنية لمنشأة',
      splitEyebrow: 'المرافقة في اتخاذ القرار',
      splitTitle: 'معاينات موضوعية لتأمين قراراتكم',
      splitBody:
        'سواء تعلق الأمر بتقييم جدوى تعلية مبنى، تدقيق منشأة قائمة قبل الاقتناء، أو الإشراف على جودة ورشة قيد الإنجاز، يقدم قطب الخبرة لدينا تحليلات واضحة وقابلة للتطبيق.',
      splitCta: 'طلب خبرة تقنية',
    },
    contact: {
      headerEyebrow: 'اتصل بنا وطلب عرض سعر',
      headerTitle: 'لنتحدث عن مشروعكم القادم.',
      headerSubtitle:
        'أرسلوا لنا الخطوط العريضة لاحتياجاتكم من أجل دراسة تقنية، مهمة خبرة، أو إنجاز شامل لجميع الأشغال.',
      formTitle: 'استمارة الطلب',
      formRequiredNote: 'الحقول المشار إليها بعلامة النجمة (*) إجبارية.',
      successTitle: 'تم تسجيل طلبكم بنجاح',
      successBodyPrefix: 'شكرًا ',
      successBodyMiddle: '. تم استلام طلبكم بخصوص « ',
      successBodySuffix: ' » من طرف فريقنا التقني بنجاح.',
      fields: {
        nameLabel: 'الاسم الكامل *',
        namePlaceholder: 'الاسم واللقب',
        nameError: 'يرجى إدخال اسمكم الكامل.',
        companyLabel: 'المؤسسة / الهيئة',
        companyPlaceholder: 'اسم الشركة أو المؤسسة',
        emailLabel: 'البريد الإلكتروني *',
        emailPlaceholder: 'contact@entreprise.dz',
        emailError: 'يرجى إدخال بريد إلكتروني صحيح.',
        phoneLabel: 'رقم الهاتف *',
        phonePlaceholder: '+213 ...',
        phoneError: 'يرجى إدخال رقم الهاتف.',
        typeLabel: 'نوع المشروع *',
        typePlaceholder: 'اختر مجال التدخل',
        typeError: 'يرجى اختيار نوع المشروع.',
        messageLabel: 'الرسالة *',
        messagePlaceholder: 'صف مشروعك، موقعه، وأهدافك...',
        messageError: 'يرجى وصف احتياجكم.',
      },
      projectTypeOptions: [
        { value: 'etudes', label: 'الدراسات التقنية والهندسة المدنية' },
        { value: 'architecture', label: 'الهندسة المعمارية والتصميم' },
        { value: 'expertise', label: 'الخبرة والتشخيص التقني' },
        { value: 'suivi', label: 'متابعة ومراقبة الأشغال' },
        { value: 'metres', label: 'دراسات الأسعار والكشوف الكمية' },
        { value: 'tce', label: 'الإنجاز لجميع الأشغال (TCE)' },
      ],
      submitButton: 'إرسال الطلب',
      infoTitle: 'معلومات الاتصال',
      infoSubtitle:
        'حقول مخصصة لاستقبال بيانات الاتصال الرسمية الموثقة لمؤسسة TAM CONSTRUCTION.',
      infoItems: {
        addressLabel: 'العنوان',
        addressValue: '[يُدرج العنوان الكامل للمكتب / المقر في الجزائر]',
        phoneLabel: 'الهاتف',
        phoneValue: '[يُدرج رقم الهاتف الرسمي]',
        emailLabel: 'البريد الإلكتروني',
        emailValue: '[يُدرج البريد الإلكتروني المهني]',
        hoursLabel: 'أوقات العمل',
        hoursValue: '[تُدرج أيام وساعات الاستقبال]',
      },
    },
  },
};
