export type ServiceCategoryId =
  | 'booking-systems'
  | 'ecommerce-catalogs'
  | 'workflow-automation'
  | 'backend-data-bi';

export interface ProjectCaseStudy {
  id: string;
  featured: boolean;
  serviceCategory?: ServiceCategoryId;
  category: string;
  categoryEn: string;
  title: string;
  titleEn: string;
  problem: string;
  problemEn?: string;
  solution: string;
  solutionEn?: string;
  impact: string;
  impactEn: string;
  customizableNote?: string;
  customizableNoteEn?: string;
  stack: string[];
  imageUrl: string;
  videoUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  demoCredentials?: {
    user: string;
    pass: string;
  };
}

export interface ServicePillar {
  id: ServiceCategoryId;
  title: string;
  titleEn: string;
  tag: string;
  tagEn: string;
  solution: string;
  solutionEn: string;
  deliverables: string[];
  deliverablesEn: string[];
}

export interface ReferenceEndorsement {
  id: string;
  author: string;
  role: string;
  roleEn: string;
  regionContext: string;
  regionContextEn: string;
  credentialBadge: string;
  credentialBadgeEn: string;
  quote: string;
  quoteEn: string;
}

export interface WhyMeItem {
  title: string;
  detail: string;
}

export interface ContactProjectTypeOption {
  value: ServiceCategoryId;
  label: string;
}
