export type Language = 'fr' | 'en';

export interface Localized<T = string> {
  fr: T;
  en: T;
}

export type ProjectStatus = 'live' | 'private-beta' | 'proprietary';

export interface ProjectScreenshot {
  src: string;
  caption: Localized<string>;
}

export interface Project {
  id: string;
  title: string;
  category: Localized<string>;
  tagline: Localized<string>;
  summary: Localized<string>;
  problem: Localized<string>;
  architecture: Localized<string>;
  impact: Localized<string>;
  tech: string[];
  coverImage: string;
  screenshots: ProjectScreenshot[];
  liveUrl?: string;
  status: ProjectStatus;
  features: Localized<string[]>;
  year: string;
}

export type ExperienceType = 'full-time' | 'independent' | 'international';

export interface Experience {
  id: string;
  role: Localized<string>;
  company: Localized<string>;
  location: Localized<string>;
  period: Localized<string>;
  type: ExperienceType;
  summary: Localized<string>;
  highlights: Localized<string[]>;
  skills: string[];
}

export interface EducationItem {
  degree: Localized<string>;
  school: string;
  period: string;
  details: Localized<string>;
}

export interface CertificationItem {
  title: string;
  issuer: Localized<string>;
  date: Localized<string>;
  category: 'bi' | 'frontend' | 'data';
}

export interface CapabilityPillar {
  number: string;
  title: Localized<string>;
  description: Localized<string>;
  deliverables: Localized<string[]>;
  tags: string[];
}

export interface RoutingTier {
  id: 'local' | 'fast' | 'reasoning';
  tierLabel: Localized<string>;
  title: Localized<string>;
  models: string[];
  latencyProfile: Localized<string>;
  costProfile: Localized<string>;
  useCases: Localized<string[]>;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
