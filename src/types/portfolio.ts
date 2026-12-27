export type Language = 'en' | 'ar' | 'de';

export type LocalizedText = Record<Language, string>;

export type ServiceId = 'portrait' | 'commercial' | 'wedding' | 'color';

export interface ServicePillar {
  id: ServiceId;
  image: string;
  objectPosition?: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  deliverables: Record<Language, string[]>;
  turnaround: LocalizedText;
}

export interface ColorGradeMeta {
  profile: string;
  profileLocalized?: LocalizedText;
  temperatureShift: string;
  temperatureShiftLocalized?: LocalizedText;
  dynamicRange: string;
  dynamicRangeLocalized?: LocalizedText;
  retouchHours: number;
  software: string[];
}

export interface PortfolioProject {
  id: string;
  title: LocalizedText;
  category: ServiceId;
  client: string;
  year: string;
  location?: string;
  locationLocalized?: LocalizedText;
  beforeImage: string;
  afterImage: string;
  objectPosition?: string;
  summary: LocalizedText;
  gradingNotes: LocalizedText;
  deliverables: string[];
  deliverablesLocalized?: Record<Language, string[]>;
  featured?: boolean;
  adobeUrl?: string;
  meta: ColorGradeMeta;
}

export interface AdobePortfolioFeed {
  source: string;
  adobePortfolioUrl: string;
  updatedAt?: string;
  projects: PortfolioProject[];
}

export interface ProcessStep {
  step: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface Testimonial {
  id: string;
  quote: LocalizedText;
  author: string;
  role: LocalizedText;
  projectType: LocalizedText;
}

export type InquiryMode = 'freelance' | 'remote';
