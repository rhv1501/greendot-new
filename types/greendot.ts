export type ProjectSector = 'rooftop' | 'cafes' | 'hospitality' | 'commercial';

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  status: 'Concept Design' | 'Completed Project';
  sector: ProjectSector;
  sectorLabel: string;
  location: string;
  summary: string;
  system: string;
  area: string;
  handover: string;
  timelineStatus: string;
  image: {
    url: string;
    alt: string;
    caption: string;
  };
  problem: string;
  siteCondition: string;
  clientRequirement: string;
  engineeringApproach: string;
  executionHighlights: string[];
  result: string;
  timelineDetail?: string;
  video?: {
    url: string;
    title: string;
    caption: string;
  };
  gallery?: Array<{
    url: string;
    alt: string;
    caption: string;
  }>;
}

export interface SpaceTypology {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  specTag: string;
  image: {
    url: string;
    alt: string;
  };
}

export interface EngineeringSystem {
  id: 'lgsf' | 'puf' | 'hybrid';
  tabLabel: string;
  heading: string;
  description: string;
  highlights: string[];
  specs: Array<{ label: string; value: string }>;
}

export interface ProtocolStep {
  step: string;
  duration: string;
  title: string;
  subtitle: string;
  detail: string;
  points: string[];
}

export interface GovernanceCommitment {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type ProjectTypeOption =
  | 'Rooftop Extension / Studio'
  | 'Café / Restaurant Pavilion'
  | 'Farmhouse / Eco-Resort'
  | 'Commercial Annex / Office'
  | 'Turnkey Interior Fit-Out'
  | 'Custom Prefab Requirement';

export interface LeadFormPayload {
  projectType: ProjectTypeOption;
  location: string;
  areaSqFt?: string;
  budgetRange?: string;
  timeline?: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  consent: boolean;
  website?: string; // Honeypot
  formLoadedAt?: number; // Spam timing check
}

