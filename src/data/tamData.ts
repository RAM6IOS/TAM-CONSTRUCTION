export type PageRoute =
  | '/'
  | '/a-propos'
  | '/nos-services'
  | '/nos-realisations'
  | '/expertise'
  | '/contact';

export interface NavItem {
  label: string;
  path: PageRoute;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Accueil', path: '/' },
  { label: 'À propos', path: '/a-propos' },
  { label: 'Nos services', path: '/nos-services' },
  { label: 'Nos réalisations', path: '/nos-realisations' },
  { label: 'Expertise', path: '/expertise' },
  { label: 'Contact', path: '/contact' },
];

export const PAGE_TITLES: Record<PageRoute, string> = {
  '/': "Accueil — TAM CONSTRUCTION | Bureau d'Études Techniques & Réalisation TCE",
  '/a-propos': "À propos — TAM CONSTRUCTION | Bureau d'Études Techniques & Réalisation TCE",
  '/nos-services': "Nos services — TAM CONSTRUCTION | Bureau d'Études Techniques & Réalisation TCE",
  '/nos-realisations': "Nos réalisations — TAM CONSTRUCTION | Bureau d'Études Techniques & Réalisation TCE",
  '/expertise': "Expertise — TAM CONSTRUCTION | Bureau d'Études Techniques & Réalisation TCE",
  '/contact': "Contact — TAM CONSTRUCTION | Bureau d'Études Techniques & Réalisation TCE",
};

export const IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrAYSqXGUDzlet7pOVFCi2_dH4iIDTMD7--RU0a1iRi-JktbT85s5S-DXNfUPkG9kAOPhShcyVh_j4nJ9_TFvtB8TOiXu1-oMXi5Q8CYT04YwyodR4YKU8IYN1IWeGuU2RFOJAQzjBkH5ke8ptXahJCqbkHBnR8kJhUQ1XTPJD8UCvw8RVm38moZQ771o3cMQmH7yV7zoCk-0SdL0AJDLnOma5b9gSP885op7xz-mwDbdyQST2WdqRFTbcw',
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

export const HOME_SERVICE_CARDS: ServiceSummaryCard[] = [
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
];

export const APPROACH_STEPS = [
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
];

export const HOME_GALLERY_ITEMS = [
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
];

export const WHY_CHOOSE_ITEMS = [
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
];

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

export const DETAILED_SERVICES: DetailedService[] = [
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
];

export type ProjectCategory =
  | 'Tous'
  | 'Construction'
  | 'Structures métalliques'
  | 'Béton armé'
  | 'Architecture'
  | 'Études techniques'
  | 'Rénovation';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Tous',
  'Construction',
  'Structures métalliques',
  'Béton armé',
  'Architecture',
  'Études techniques',
  'Rénovation',
];

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'Tous'>;
  title: string;
  shortDesc: string;
  modalDesc: string;
  image: string;
  alt: string;
  prestations: string[];
  contactTypeValue: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ensemble-residentiel-commercial',
    category: 'Construction',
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
    category: 'Structures métalliques',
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
    category: 'Béton armé',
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
    category: 'Architecture',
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
    category: 'Études techniques',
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
    category: 'Rénovation',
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
];

export const EXPERTISE_PILLARS = [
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
];

export const DOMAINES_CLES_LINKS: Array<{ label: string; path: PageRoute; anchor?: string }> = [
  { label: 'Études techniques & génie civil', path: '/nos-services', anchor: 'etudes-genie-civil' },
  { label: 'Architecture et conception', path: '/nos-services', anchor: 'architecture-conception' },
  { label: 'Expertise technique', path: '/nos-services', anchor: 'expertise-technique' },
  { label: 'Suivi et contrôle des travaux', path: '/nos-services', anchor: 'suivi-controle' },
  { label: "Réalisation tous corps d'état", path: '/nos-services', anchor: 'realisation-tce' },
];
