import {
  CapabilityPillar,
  CertificationItem,
  EducationItem,
  Experience,
  Localized,
  Project,
  RoutingTier,
} from '../types';

/**
 * Drop a real professional headshot at /public/profile-pro.jpg and set this
 * constant to '/profile-pro.jpg' to replace the typographic monogram portrait.
 */
export const PROFILE_PHOTO_URL: string | null = null;

export const PERSONAL_INFO = {
  name: 'Kevin Brunez',
  initials: 'KB',
  email: 'brunezkevin@gmail.com',
  githubUrl: 'https://github.com/ketve76',
  repoUrl: 'https://github.com/ketve76/KBfoliopro',
  linkedinUrl: 'https://www.linkedin.com/in/kevin-brunez-434121263/',
  siteUrl: 'https://kbfoliopro.netlify.app',
  location: {
    fr: 'Montréal, Québec · Remote disponible',
    en: 'Montréal, Québec · Available Remote',
  } satisfies Localized,
  shortLocation: {
    fr: 'Montréal, QC',
    en: 'Montréal, QC',
  } satisfies Localized,
  roleTitle: {
    fr: "Analyste gouvernance de données et intelligence d'affaires",
    en: 'Data Governance & Business Intelligence Analyst',
  } satisfies Localized,
  organization: {
    fr: 'Ordre des ingénieurs du Québec (OIQ)',
    en: 'Ordre des ingénieurs du Québec (OIQ)',
  } satisfies Localized,
  department: {
    fr: "Bureau de l'efficience organisationnelle · Direction générale",
    en: 'Office of Organizational Efficiency · Executive Management',
  } satisfies Localized,
  availability: {
    fr: 'Montréal · Bilingue FR/EN · Disponible pour mandats conseil',
    en: 'Montréal · Bilingual FR/EN · Open to advisory & freelance',
  } satisfies Localized,
};

export const HERO_COPY = {
  headline: {
    fr: "Data, Intelligence d'Affaires & Systèmes IA.",
    en: 'Data, Business Intelligence & AI Systems.',
  } satisfies Localized,
  subheadline: {
    fr: "Analyste gouvernance de données et intelligence d'affaires au Bureau de l'efficience organisationnelle (Direction générale · OIQ) et architecte de systèmes IA. Fort d'un parcours hybride RH stratégique → Data → IA, je relie décisions exécutives, gouvernance analytique et produits logiciels en production.",
    en: 'Data Governance & Business Intelligence Analyst in the Office of Organizational Efficiency (Executive Management · OIQ) and AI systems architect. With a hybrid Strategic HR → Data → AI track record, I bridge executive decisions, analytics governance, and production software.',
  } satisfies Localized,
  ctaPrimary: {
    fr: 'Explorer les projets',
    en: 'Explore case studies',
  } satisfies Localized,
  ctaSecondary: {
    fr: 'Prendre contact',
    en: 'Get in touch',
  } satisfies Localized,
  ctaResume: {
    fr: 'Aperçu CV',
    en: 'View Resume',
  } satisfies Localized,
  askAiPrompt: {
    fr: "Poser une question à l'assistant IA",
    en: 'Ask my AI assistant',
  } satisfies Localized,
  profileCardRows: [
    {
      label: { fr: 'Rattachement', en: 'Department' },
      value: { fr: "Bureau de l'efficience org. · DG", en: 'Organizational Efficiency · Exec' },
    },
    {
      label: { fr: 'Spécialité IA', en: 'AI Focus' },
      value: { fr: 'Multi-LLM Cloud & Local', en: 'Cloud & Local Multi-LLM' },
    },
    {
      label: { fr: 'Certifications', en: 'Credentials' },
      value: { fr: 'Microsoft Power BI · Meta Front-End', en: 'Microsoft Power BI · Meta Front-End' },
    },
    {
      label: { fr: 'Langues', en: 'Languages' },
      value: { fr: 'Français (natif) · Anglais (pro)', en: 'French (native) · English (pro)' },
    },
  ],
  proofMetrics: [
    {
      value: '10+ ans',
      valueEn: '10+ yrs',
      label: { fr: 'Parcours hybride RH → Data → IA', en: 'Hybrid HR → Data → AI track record' },
    },
    {
      value: 'OIQ · DG',
      valueEn: 'OIQ · Exec',
      label: { fr: 'Gouvernance données & KPIs exécutifs', en: 'Data governance & executive KPIs' },
    },
    {
      value: '3 produits',
      valueEn: '3 products',
      label: { fr: 'Apps SaaS & outils IA conçus de 0 à 1', en: 'SaaS & AI tools built 0-to-1' },
    },
    {
      value: 'Cloud + Local',
      valueEn: 'Cloud + Local',
      label: { fr: 'Routage Claude, Gemini, Gemma 4 & Qwen', en: 'Claude, Gemini, Gemma 4 & Qwen routing' },
    },
  ],
};

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    number: '01',
    title: {
      fr: "Business Intelligence & Gouvernance",
      en: 'Business Intelligence & Governance',
    },
    description: {
      fr: "Transformation de données métier complexes en systèmes de pilotage adoptés par les directions. Modélisation rigoureuse, qualité des données et alignement continu entre besoins d'affaires et équipes TI.",
      en: 'Turning complex operational data into executive decision systems that actually get adopted. Rigorous modeling, data quality standards, and alignment between business leaders and IT.',
    },
    deliverables: {
      fr: [
        'Architecture Power BI, modélisation DAX/SQL & pipelines ETL',
        'Tableaux de bord exécutifs, rapports annuels & gouvernementaux',
        'Gouvernance des indicateurs et conduite du changement',
      ],
      en: [
        'Power BI architecture, DAX/SQL modeling & ETL pipelines',
        'Executive dashboards, annual & regulatory reporting',
        'KPI governance and stakeholder change management',
      ],
    },
    tags: ['Power BI', 'DAX', 'SQL', 'ETL', 'Data Governance'],
  },
  {
    number: '02',
    title: {
      fr: 'Orchestration Multi-LLM & Agents IA',
      en: 'Multi-LLM Orchestration & AI Agents',
    },
    description: {
      fr: "Conception de workflows IA pragmatiques où chaque tâche est routée vers le bon modèle selon le coût, la confidentialité et la latence — du modèle open-source local au modèle frontier.",
      en: 'Designing pragmatic AI workflows where each task routes to the optimal model by cost, privacy, and latency — from local open-weights models to frontier cloud reasoning.',
    },
    deliverables: {
      fr: [
        'Routage hybride Claude (Opus/Sonnet/Haiku), Gemini & LLMs locaux',
        'Serveurs MCP sur mesure reliant outils métier, BI et APIs',
        'Automatisation opérationnelle via n8n, Power Automate & Agents',
      ],
      en: [
        'Hybrid routing across Claude (Opus/Sonnet/Haiku), Gemini & local LLMs',
        'Custom MCP servers connecting internal BI, finance & APIs',
        'Operational automation via n8n, Power Automate & Agent SDK',
      ],
    },
    tags: ['Claude SDK', 'Gemini API', 'MCP', 'Gemma 4 / Qwen', 'n8n'],
  },
  {
    number: '03',
    title: {
      fr: 'Produits SaaS & Analytics Web3',
      en: 'SaaS Engineering & Web3 Analytics',
    },
    description: {
      fr: "Développement complet d'applications web TypeScript/React et d'outils Python d'analyse financière. Lecture critique des tokenomics, métriques on-chain et structures de liquidité.",
      en: 'End-to-end delivery of TypeScript/React web products and Python financial analytics engines. Critical analysis of tokenomics, on-chain flows, and liquidity structures.',
    },
    deliverables: {
      fr: [
        'Applications React / TypeScript / Tailwind serverless & Stripe',
        'Outils Python d’analyse de marché, signaux et backtesting',
        'Due diligence tokenomics, flux dérivés et monitoring on-chain',
      ],
      en: [
        'Serverless React / TypeScript / Tailwind & Stripe SaaS apps',
        'Python market analytics, signal pipelines & backtesting',
        'Tokenomics due diligence, derivatives & on-chain monitoring',
      ],
    },
    tags: ['React', 'TypeScript', 'Python', 'Tokenomics', 'On-chain'],
  },
];

export const ROUTING_TIERS: RoutingTier[] = [
  {
    id: 'local',
    tierLabel: { fr: 'Niveau 01 · Local & Confidentialité', en: 'Tier 01 · Local & Privacy-First' },
    title: { fr: 'Exécution locale à coût marginal nul', en: 'Zero-marginal-cost local inference' },
    models: ['Gemma 4', 'Qwen (LM Studio)'],
    latencyProfile: { fr: 'Local · 0 fuite de données', en: 'Local · Zero data egress' },
    costProfile: { fr: 'Coût API : 0 $', en: 'API Cost: $0' },
    useCases: {
      fr: [
        'Traitement batch à fort volume et classification répétitive',
        'Prototypage sur documents internes ou données sensibles',
        'Benchmarking qualité/latence face aux APIs cloud',
      ],
      en: [
        'High-volume batch processing and repetitive classification',
        'Prototyping on internal documents or sensitive datasets',
        'Continuous quality/latency benchmarking against cloud APIs',
      ],
    },
  },
  {
    id: 'fast',
    tierLabel: { fr: 'Niveau 02 · Production Temps Réel', en: 'Tier 02 · Real-Time Production' },
    title: { fr: 'Exécution rapide & intégration produit', en: 'Fast execution & product integration' },
    models: ['Claude Sonnet / Haiku', 'Gemini 2.5 Flash'],
    latencyProfile: { fr: 'Faible latence · API serverless', en: 'Low latency · Serverless API' },
    costProfile: { fr: 'Optimisé coût/débit', en: 'Cost/throughput optimized' },
    useCases: {
      fr: [
        'Développement quotidien, refactoring et génération de tests',
        'Assistants intégrés aux apps (WorthPilot, chatbot portfolio)',
        'Pipelines n8n et webhooks enrichis par LLM',
      ],
      en: [
        'Daily software engineering, refactoring, and test generation',
        'Embedded app copilots (WorthPilot advisor, portfolio assistant)',
        'LLM-enriched n8n workflows and operational webhooks',
      ],
    },
  },
  {
    id: 'reasoning',
    tierLabel: { fr: 'Niveau 03 · Architecture & Stratégie', en: 'Tier 03 · Architecture & Strategy' },
    title: { fr: 'Raisonnement profond & audits critiques', en: 'Deep reasoning & critical reviews' },
    models: ['Claude Opus', 'Claude Agent SDK'],
    latencyProfile: { fr: 'Haute précision · Multi-étapes', en: 'High precision · Multi-step' },
    costProfile: { fr: 'Ciblé haute valeur', en: 'Targeted high-leverage' },
    useCases: {
      fr: [
        'Conception d’architecture logicielle et modélisation data complexe',
        'Audits sécurité, conformité et revues de code transverses',
        'Orchestration d’agents autonomes connectés via serveurs MCP',
      ],
      en: [
        'Software architecture design and complex data modeling',
        'Security, compliance, and cross-codebase technical audits',
        'Autonomous multi-step agents wired through custom MCP servers',
      ],
    },
  },
];

export const MCP_INTEGRATIONS = [
  { name: 'GitHub', role: { fr: 'PRs, revues & releases', en: 'PRs, reviews & releases' } },
  { name: 'Supabase', role: { fr: 'Schémas, SQL & RLS', en: 'Schemas, SQL & RLS' } },
  { name: 'Netlify', role: { fr: 'Déploiements & functions', en: 'Deploys & functions' } },
  { name: 'Stripe', role: { fr: 'Plans SaaS & facturation', en: 'SaaS billing & plans' } },
  { name: 'Power BI / Python', role: { fr: 'DAX, SQL & notebooks ML', en: 'DAX, SQL & ML notebooks' } },
  { name: 'n8n', role: { fr: 'Webhooks & automatisation', en: 'Webhooks & automation' } },
];

export const PROJECTS: Project[] = [
  {
    id: 'worthpilot',
    title: 'WorthPilot',
    category: { fr: 'Finance personnelle & IA · SaaS', en: 'Personal Finance & AI · SaaS' },
    tagline: {
      fr: 'Cockpit patrimonial complet avec conseiller IA Gemini et modèle SaaS multi-niveaux.',
      en: 'End-to-end personal wealth cockpit with embedded Gemini AI advisor and tiered SaaS billing.',
    },
    summary: {
      fr: "Application SaaS centralisant comptes, transactions, portefeuilles boursiers & crypto, budgets, prévisions de trésorerie et un conseiller IA connecté aux métriques financières de l'utilisateur.",
      en: 'Full-stack SaaS unifying accounts, transactions, equities & crypto portfolios, budgets, cash-flow forecasting, and an AI advisor grounded in the user’s real financial metrics.',
    },
    problem: {
      fr: "Les particuliers jonglent entre courtiers, exchanges crypto, feuilles Excel et applications bancaires fragmentées — sans vue consolidée ni analyse actionnable de leur santé financière.",
      en: 'Individuals juggle brokerages, crypto exchanges, spreadsheets, and fragmented banking apps — lacking a consolidated net-worth view or actionable diagnostics.',
    },
    architecture: {
      fr: "Interface React/TypeScript/Tailwind connectée à des flux de prix actions & crypto, moteur de scoring de santé financière (0–100), conseiller IA propulsé par Gemini et abonnements Stripe (Free / Pro / Premium).",
      en: 'React/TypeScript/Tailwind frontend paired with equity & crypto price feeds, a 0–100 financial health scoring engine, a Gemini-powered advisor, and Stripe tiered subscriptions (Free / Pro / Premium).',
    },
    impact: {
      fr: "Produit fonctionnel actuellement en bêta privée sur un cercle restreint d'utilisateurs pilotes pour valider la précision des prévisions avant ouverture publique.",
      en: 'Working product currently in private beta with a closed pilot group to validate forecasting accuracy and UX ahead of public launch.',
    },
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Gemini API', 'Supabase', 'Stripe'],
    coverImage: '/worthpilot-ai.png',
    screenshots: [
      {
        src: '/worthpilot-ai.png',
        caption: {
          fr: 'Conseiller financier IA Gemini avec score de santé financière et accès contextuel',
          en: 'Gemini AI financial advisor with health score and contextual portfolio access',
        },
      },
      {
        src: '/worthpilot-dashboard.png',
        caption: {
          fr: 'Tableau de bord consolidé (jeu de données test) : valeur nette, budgets et flux mensuels',
          en: 'Consolidated wealth dashboard (test dataset): net worth, budgets, and monthly flows',
        },
      },
      {
        src: '/worthpilot-stocks.png',
        caption: {
          fr: 'Suivi actions & watchlist multi-horizons (1H → 5Y) et horaires de marchés',
          en: 'Equities tracker & multi-horizon watchlist (1H → 5Y) with live market hours',
        },
      },
      {
        src: '/worthpilot-calendar.png',
        caption: {
          fr: 'Calendrier financier des transactions récurrentes et prévisions de cash-flow',
          en: 'Financial calendar for recurring transactions and cash-flow projections',
        },
      },
      {
        src: '/worthpilot-pricing.png',
        caption: {
          fr: 'Architecture tarifaire SaaS multi-niveaux (Free / Pro / Premium) intégrée avec Stripe',
          en: 'Tiered SaaS pricing architecture (Free / Pro / Premium) powered by Stripe',
        },
      },
    ],
    status: 'private-beta',
    year: '2025 – 2026',
    features: {
      fr: [
        'Vue patrimoniale unifiée : actifs, liquidités, dettes, revenus et dépenses mensuelles.',
        'Suivi boursier & crypto avec graphiques multi-horizons (1H → 5Y) et watchlist.',
        'Conseiller IA (Gemini) : score de santé financière 0–100, diagnostic budgétaire et actions rapides.',
        'Calendrier de cash-flow avec transactions récurrentes et alertes d’échéances.',
        'Gestion complète des abonnements SaaS (Free / Pro CA$10.99 / Premium CA$24.99) via Stripe.',
      ],
      en: [
        'Unified wealth cockpit covering assets, liquid net worth, liabilities, and cash flows.',
        'Equities & crypto portfolio tracking with 1H → 5Y charts and live market hours.',
        'Gemini AI advisor: 0–100 financial health score, budget insights, and quick actions.',
        'Recurring financial calendar with cash-flow projections and upcoming alerts.',
        'Multi-tier SaaS subscription engine (Free / Pro CA$10.99 / Premium CA$24.99) via Stripe.',
      ],
    },
  },
  {
    id: 'crypto-signal',
    title: 'Crypto Signal · War Room',
    category: { fr: 'Analytics Marchés & IA · Propriétaire', en: 'Market Analytics & AI · Proprietary' },
    tagline: {
      fr: 'Terminal macro TradFi + Crypto et scanner quantitatif assisté par IA pour l’aide à la décision.',
      en: 'TradFi + Crypto macro terminal and AI-assisted quantitative scanner for structured market decisions.',
    },
    summary: {
      fr: "Poste de pilotage combinant indicateurs macro (S&P 500, NASDAQ, Or, DXY, VIX), métriques dérivés crypto (liquidations, funding, dominance) et scanner quantitatif multi-modèles avec backtesting.",
      en: 'Control room combining macro benchmarks (S&P 500, NASDAQ, Gold, DXY, VIX), crypto derivatives telemetry (liquidations, funding, dominance), and a multi-model quantitative scanner.',
    },
    problem: {
      fr: "L'analyse de marché crypto exige de croiser des dizaines de sources disparates (macro, carnets d'ordres, funding rates, indicateurs techniques) sous forte contrainte de temps et de biais émotionnels.",
      en: 'Crypto market analysis requires cross-checking macro feeds, derivatives funding, liquidation clusters, and technical indicators quickly without emotional bias.',
    },
    architecture: {
      fr: "Frontend React/TypeScript orienté terminal financier couplé à des scripts Python d'agrégation de flux vérifiés (CoinGecko, Twelve Data, structure de liquidité) et à une couche de raisonnement IA anti-hallucination.",
      en: 'Financial-terminal React/TypeScript UI backed by Python ingestion pipelines (CoinGecko, Twelve Data, liquidation depth) and grounded AI reasoning with verifiable data sources.',
    },
    impact: {
      fr: "Outil propriétaire en usage personnel continu, réduisant le temps d'analyse multi-actifs de 45 minutes à quelques secondes par synthèse structurée.",
      en: 'Proprietary tool in active personal use, condensing multi-asset macro and derivatives reviews from 45 minutes into structured briefings in seconds.',
    },
    tech: ['React', 'TypeScript', 'Python', 'Gemini API', 'Market Feeds', 'Backtesting'],
    coverImage: '/global-analysis.png',
    screenshots: [
      {
        src: '/global-analysis.png',
        caption: {
          fr: 'War Room V4 : synthèse macro TradFi vs Crypto, dérivés on-chain et calendrier catalyseurs',
          en: 'War Room V4: TradFi vs Crypto macro brief, on-chain derivatives, and catalyst calendar',
        },
      },
      {
        src: '/token-analysis-1.png',
        caption: {
          fr: 'Terminal V3.0 : scanner quantitatif, graphiques techniques et structure de liquidité',
          en: 'Terminal V3.0: quantitative scanner, technical charts, and liquidity depth map',
        },
      },
      {
        src: '/token-analysis-2.png',
        caption: {
          fr: 'Analyse détaillée multi-indicateurs et scénarios de risque structurés',
          en: 'Multi-indicator breakdown and structured risk scenarios',
        },
      },
      {
        src: '/token-analysis-3.png',
        caption: {
          fr: 'Journal et suivi historique pour évaluation disciplinée des signaux',
          en: 'Historical log and signal evaluation workflow',
        },
      },
    ],
    status: 'proprietary',
    year: '2024 – 2026',
    features: {
      fr: [
        'Vue macro croisée TradFi (S&P 500, NASDAQ, VIX, DXY, Or) et marché Crypto en un écran.',
        'Monitoring dérivés : liquidations 24h, funding rates, ratio long/short et niveaux clés de liquidité.',
        'Scanner quantitatif ancré sur flux vérifiés (CoinGecko, Twelve Data) avec génération de plans Scalp / Intraday / Swing.',
        'Journal de trading et module de paper trading / backtesting pour valider la discipline stratégique.',
      ],
      en: [
        'Cross-market macro view uniting TradFi (S&P 500, NASDAQ, VIX, DXY, Gold) and Crypto.',
        'Derivatives telemetry: 24h liquidations, funding rates, long/short skew, and liquidity magnets.',
        'Quantitative scanner grounded in verified feeds (CoinGecko, Twelve Data) for Scalp / Intraday / Swing setups.',
        'Trade journal and paper-trading / backtesting workflow for disciplined evaluation.',
      ],
    },
  },
  {
    id: 'canadeals',
    title: 'Canadeals.ca',
    category: { fr: 'Plateforme Communautaire · Full-Stack', en: 'Community Platform · Full-Stack' },
    tagline: {
      fr: 'Plateforme canadienne de partage et de curation communautaire de bons plans.',
      en: 'Canadian community-curated deals platform with voting, discussions, and merchant feeds.',
    },
    summary: {
      fr: "Application web complète inspirée des plateformes de curation communautaire : soumission d'offres, système de vote chaud/froid, commentaires, filtres de découverte et répertoires marchands canadiens.",
      en: 'Full-stack community curation app featuring deal submissions, hot/cold voting, threaded comments, discovery filters, and Canadian merchant directories.',
    },
    problem: {
      fr: "Concevoir de zéro une plateforme communautaire canadienne rapide, moderne et modérable, adaptée aux enseignes locales (Walmart, Amazon.ca, Canadian Tire, Best Buy).",
      en: 'Build a fast, modern, moderatable Canadian deals community from scratch tailored to local retailers (Walmart, Amazon.ca, Canadian Tire, Best Buy).',
    },
    architecture: {
      fr: "Frontend React/TypeScript/Tailwind déployé sur Netlify avec backend Supabase (authentification, base relationnelle Postgres, politiques RLS, gestion des votes et commentaires).",
      en: 'React/TypeScript/Tailwind frontend hosted on Netlify backed by Supabase (Auth, Postgres relational schema, RLS policies, votes, and comments).',
    },
    impact: {
      fr: "Plateforme en ligne démontrant la maîtrise d'un produit communautaire complet (authentification, modération, UX responsive et architecture Supabase).",
      en: 'Live production web app demonstrating full-stack community architecture (auth, moderation, responsive UX, and Supabase backend).',
    },
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Netlify'],
    coverImage: '/canadeals-home.png',
    screenshots: [
      {
        src: '/canadeals-home.png',
        caption: {
          fr: 'Flux principal avec filtres (New, Hot, Trending, For You) et marchands canadiens',
          en: 'Main discovery feed with filters (New, Hot, Trending, For You) and Canadian merchants',
        },
      },
      {
        src: '/canadeals-detail.png',
        caption: {
          fr: 'Modale produit détaillée, vote communautaire, lien marchand et fil de commentaires',
          en: 'Detailed deal modal with community voting, merchant link, and comment thread',
        },
      },
    ],
    liveUrl: 'https://canadeals.netlify.app',
    status: 'live',
    year: '2025 – 2026',
    features: {
      fr: [
        'Feed communautaire avec tri multi-critères : New, Hot, Trending et For You.',
        'Mécanique de vote chaud/froid, favoris, signalement et fil de commentaires modérable.',
        'Fiches produit détaillées avec accès direct au marchand et recherche avancée.',
        'Architecture complète authentification + base Postgres + RLS sur Supabase.',
      ],
      en: [
        'Community feed with multi-mode sorting: New, Hot, Trending, and For You.',
        'Hot/cold voting mechanics, bookmarks, reporting, and moderatable comment threads.',
        'Detailed deal views with direct merchant links and advanced search.',
        'Full Supabase backend with authentication, Postgres schema, and RLS.',
      ],
    },
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'oiq-coord',
    role: {
      fr: "Analyste gouvernance de données et intelligence d'affaires",
      en: 'Data Governance & Business Intelligence Analyst',
    },
    company: {
      fr: "Ordre des ingénieurs du Québec (OIQ) — Bureau de l'efficience organisationnelle (Direction générale)",
      en: 'Ordre des ingénieurs du Québec (OIQ) — Office of Organizational Efficiency (Executive Management)',
    },
    location: { fr: 'Montréal, QC', en: 'Montréal, QC' },
    period: { fr: 'Juin 2025 – Présent', en: 'Jun 2025 – Present' },
    type: 'full-time',
    summary: {
      fr: "Rôle stratégique au sein du Bureau de l'efficience organisationnelle (rattaché à la Direction générale) : gouvernance des données, culture BI et pilotage exécutif.",
      en: 'Strategic role within the Office of Organizational Efficiency (reporting to Executive Management): data governance, BI adoption, and executive decision support.',
    },
    highlights: {
      fr: [
        "Membre du Bureau de l'efficience organisationnelle, rattaché directement à la Direction générale.",
        'Coordination de la collecte, de la fiabilité et de la gouvernance des données pour les KPIs stratégiques.',
        'Soutien à la prise de décision exécutive via des tableaux de bord de performance orientés action.',
        'Interface directe entre besoins métiers, gouvernance organisationnelle et équipes TI.',
      ],
      en: [
        'Member of the Office of Organizational Efficiency reporting directly to Executive Management.',
        'Coordinate data collection, quality, and governance across organization-wide strategic KPIs.',
        'Support executive decision-making through actionable performance dashboards.',
        'Bridge business priorities, governance standards, and IT delivery teams.',
      ],
    },
    skills: ['Gouvernance Données', 'Stratégie BI', 'Power BI', 'Direction Générale', 'KPIs'],
  },
  {
    id: 'builder-ai',
    role: {
      fr: 'Builder Produit & Architecte Systèmes IA',
      en: 'Product Builder & AI Systems Architect',
    },
    company: {
      fr: 'Indépendant — WorthPilot, Crypto Signal, Canadeals',
      en: 'Independent — WorthPilot, Crypto Signal, Canadeals',
    },
    location: { fr: 'Montréal, QC · Remote', en: 'Montréal, QC · Remote' },
    period: { fr: '2023 – Présent', en: '2023 – Present' },
    type: 'independent',
    summary: {
      fr: "Conception et mise en production d'applications SaaS et de pipelines multi-LLM optimisant coût, latence et confidentialité entre cloud et modèles locaux.",
      en: 'Designing and shipping SaaS applications and multi-LLM pipelines optimizing cost, latency, and privacy across cloud and local open-weights models.',
    },
    highlights: {
      fr: [
        'Conception 0-à-1 de produits complets : WorthPilot (SaaS finance IA), Canadeals.ca et Crypto Signal.',
        'Architecture de routage hybride multi-LLM : Claude (Opus/Sonnet/Haiku), Gemini et modèles locaux (Gemma 4, Qwen).',
        'Création de serveurs MCP sur mesure et de workflows automatisés (Agent SDK, n8n, serverless).',
        'Veille continue sur les écosystèmes IA (Mila), marchés financiers et analytics Web3/tokenomics.',
      ],
      en: [
        'End-to-end 0-to-1 delivery of WorthPilot (AI personal finance SaaS), Canadeals.ca, and Crypto Signal.',
        'Hybrid multi-LLM routing across Claude (Opus/Sonnet/Haiku), Gemini, and local models (Gemma 4, Qwen).',
        'Custom MCP servers and automated workflows using Agent SDK, n8n, and serverless functions.',
        'Continuous research across AI ecosystems (Mila), financial markets, and Web3/tokenomics analytics.',
      ],
    },
    skills: ['React / TypeScript', 'Orchestration LLM', 'MCP Servers', 'Python', 'Supabase'],
  },
  {
    id: 'oiq-tech',
    role: {
      fr: 'Technicien Indicateurs & Amélioration Continue',
      en: 'Performance Indicators & Continuous Improvement Specialist',
    },
    company: {
      fr: 'Ordre des ingénieurs du Québec (OIQ)',
      en: 'Ordre des ingénieurs du Québec (OIQ)',
    },
    location: { fr: 'Montréal, QC', en: 'Montréal, QC' },
    period: { fr: 'Oct. 2019 – Juin 2025', en: 'Oct 2019 – Jun 2025' },
    type: 'full-time',
    summary: {
      fr: "Pivot complet vers la Data sur près de 6 ans : déploiement de l'intelligence d'affaires, automatisation des processus et intégration progressive de l'IA.",
      en: 'Nearly 6-year transition into Data & BI: organization-wide BI rollout, process automation, and early AI integration into operations.',
    },
    highlights: {
      fr: [
        "Déploiement structuré de l'intelligence d'affaires (Power BI) : modèles de données, tableaux de bord et bonnes pratiques.",
        'Responsable de la production et de la fiabilité des rapports annuels, gouvernementaux et internes.',
        "Automatisation de processus opérationnels via Power Automate et intégration de l'IA dans les workflows.",
        'Expert de contenu data sur les projets de transformation numérique transverses.',
      ],
      en: [
        'Rolled out Power BI analytics across the organization — data models, dashboards, and standards.',
        'Owned delivery and accuracy of annual, government, and internal management reports.',
        'Automated recurring operational workflows with Power Automate and introduced AI tools.',
        'Served as data subject-matter expert across cross-functional digital transformation initiatives.',
      ],
    },
    skills: ['Power BI', 'DAX', 'Power Automate', 'SharePoint', 'Intégration IA'],
  },
  {
    id: 'pole-emploi',
    role: {
      fr: 'Chargé de Développement Professionnel & Recrutement',
      en: 'Professional Development & Recruitment Specialist',
    },
    company: {
      fr: 'Pôle Emploi — Direction RH Nord-Ouest',
      en: 'Pôle Emploi — Northwest Regional HR Directorate',
    },
    location: { fr: 'Rouen, France', en: 'Rouen, France' },
    period: { fr: 'Juin 2018 – Janv. 2019', en: 'Jun 2018 – Jan 2019' },
    type: 'full-time',
    summary: {
      fr: 'Pilotage du recrutement régional, de la campagne apprentissage et du reporting RH au sein de la Direction RH Nord-Ouest.',
      en: 'Led regional recruitment pipelines, apprenticeship programs, and HR analytics reporting within the Northwest Regional HR Directorate.',
    },
    highlights: {
      fr: [
        'Recrutement bout-en-bout pour la Direction RH régionale : sourcing, présélection et entretiens.',
        'Pilotage du développement professionnel et de la campagne apprentissage 2019.',
        'Conception de tableaux de bord de suivi RH régionaux sous Excel (TCD, indicateurs clés).',
      ],
      en: [
        'End-to-end regional recruitment: sourcing, screening, and structured candidate interviews.',
        'Managed professional development programs and the 2019 regional apprenticeship campaign.',
        'Built regional HR reporting dashboards and KPI trackers in Excel.',
      ],
    },
    skills: ['Recrutement', 'Développement Pro', 'Reporting RH', 'Direction Régionale'],
  },
  {
    id: 'australia',
    role: {
      fr: 'PVT Australie — Expérience Internationale & Management Ops',
      en: 'Working Holiday Australia — International Immersion & Ops Management',
    },
    company: {
      fr: "Année internationale · Australie de l'Ouest",
      en: 'International Year · Western Australia',
    },
    location: { fr: 'Perth, Australie', en: 'Perth, Australia' },
    period: { fr: 'Mars 2017 – Fév. 2018', en: 'Mar 2017 – Feb 2018' },
    type: 'international',
    summary: {
      fr: "Immersion complète en environnement anglophone avec progression rapide en gestion opérationnelle jusqu'au poste de Bar Manager.",
      en: 'Full 1-year English-speaking immersion with rapid operational progression from entry roles to Bar Manager.',
    },
    highlights: {
      fr: [
        "Acquisition de l'anglais professionnel courant (capacité professionnelle complète FR/EN).",
        'Progression opérationnelle en hospitality : barman → assistant manager → bar manager.',
        'Adaptabilité interculturelle, gestion d’équipe sous pression et sens aigu du service.',
      ],
      en: [
        'Achieved full professional proficiency in English (bilingual FR/EN).',
        'Rapid hospitality progression from bartender to assistant manager and bar manager.',
        'Cross-cultural adaptability, fast-paced team operations, and high-touch client service.',
      ],
    },
    skills: ['Bilingue FR/EN', 'Management Ops', 'Adaptabilité', 'Relation Client'],
  },
  {
    id: 'faurecia',
    role: {
      fr: 'Généraliste RH — Pilotage PSE',
      en: 'HR Generalist — Restructuring Plan (PSE) Lead Support',
    },
    company: {
      fr: 'Faurecia Interior Systems',
      en: 'Faurecia Interior Systems',
    },
    location: { fr: 'Theillay, France', en: 'Theillay, France' },
    period: { fr: 'Juin 2015 – Nov. 2016', en: 'Jun 2015 – Nov 2016' },
    type: 'full-time',
    summary: {
      fr: "Support direct au Directeur RH, Responsable RH et CODIR dans un contexte industriel critique, incluant le pilotage opérationnel d'un Plan de Sauvegarde de l'Emploi.",
      en: 'Direct support to the HR Director, HR Manager, and Executive Committee in a high-stakes industrial setting, including operational delivery of a restructuring plan (PSE).',
    },
    highlights: {
      fr: [
        'Participation aux réunions CODIR et accompagnement direct des managers opérationnels.',
        "Pilotage opérationnel d'un Plan de Sauvegarde de l'Emploi (PSE) en contexte de crise industrielle.",
        'Production et fiabilisation du Dashboard RH (indicateurs sociaux, effectifs, KPIs).',
      ],
      en: [
        'Participated in Executive Committee (CODIR) meetings and advised site managers.',
        'Co-led operational execution of a sensitive industrial restructuring plan (PSE).',
        'Maintained site HR dashboards covering headcount, social metrics, and KPIs.',
      ],
    },
    skills: ['Gestion de Crise (PSE)', 'CODIR', 'Dashboard RH', 'Relations Sociales'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: {
      fr: 'Master Développement des Ressources Humaines',
      en: 'Master’s Degree in Human Resources Development',
    },
    school: 'CESI — France',
    period: '2015 – 2016',
    details: {
      fr: 'Audit social, négociation collective, pilotage de projets et conduite du changement.',
      en: 'Organizational audit, labor negotiation, project management, and change leadership.',
    },
  },
  {
    degree: {
      fr: 'Licence AES (Administration Économique et Sociale)',
      en: 'Bachelor’s Degree in Economics & Management (AES)',
    },
    school: 'Université du Havre — France',
    period: '2011 – 2013',
    details: {
      fr: 'Économie, gestion financière, droit des affaires et comptabilité.',
      en: 'Economics, financial management, business law, and accounting.',
    },
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Microsoft Power BI Data Analyst',
    issuer: {
      fr: 'Microsoft · Professional Certificate (6+ mois)',
      en: 'Microsoft · Professional Certificate (6+ months)',
    },
    date: { fr: 'Mai 2025', en: 'May 2025' },
    category: 'bi',
  },
  {
    title: 'Meta Front-End Developer',
    issuer: {
      fr: 'Meta · Professional Certificate (6+ mois)',
      en: 'Meta · Professional Certificate (6+ months)',
    },
    date: { fr: 'Juin 2024', en: 'June 2024' },
    category: 'frontend',
  },
  {
    title: 'Data Modeling in Power BI',
    issuer: { fr: 'Microsoft', en: 'Microsoft' },
    date: { fr: 'Août 2024', en: 'Aug 2024' },
    category: 'data',
  },
  {
    title: 'Extract, Transform and Load Data in Power BI',
    issuer: { fr: 'Microsoft', en: 'Microsoft' },
    date: { fr: 'Juin 2024', en: 'June 2024' },
    category: 'data',
  },
];

export const AI_QUICK_PROMPTS: Localized<string[]> = {
  fr: [
    'Résume le profil hybride de Kevin en 30 secondes',
    'Quelle est son expérience en Power BI et à l’OIQ ?',
    'Comment orchestre-t-il les modèles cloud et locaux ?',
    'Parle-moi de WorthPilot et de Crypto Signal',
  ],
  en: [
    'Summarize Kevin’s hybrid profile in 30 seconds',
    'What is his Power BI & OIQ leadership experience?',
    'How does he orchestrate cloud and local LLMs?',
    'Tell me about WorthPilot and Crypto Signal',
  ],
};

export const CONTACT_SUBJECTS: Localized<string[]> = {
  fr: [
    'Mission freelance / Conseil BI & IA',
    'Collaboration produit ou technique',
    'Demande de démo (WorthPilot / Crypto Signal)',
    'Opportunité de poste',
    'Autre demande',
  ],
  en: [
    'Freelance / BI & AI Advisory',
    'Product or Technical Collaboration',
    'Demo Request (WorthPilot / Crypto Signal)',
    'Full-Time Opportunity',
    'Other Inquiry',
  ],
};
