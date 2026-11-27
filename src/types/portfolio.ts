export interface ProjectCaseStudy {
  id: string;
  featured: boolean;
  category: string;
  categoryEn: string;
  title: string;
  titleEn: string;
  problem: string;
  solution: string;
  impact: string;
  impactEn: string;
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
  id: string;
  title: string;
  titleEn: string;
  tag: string;
  tagEn: string;
  solution: string;
  solutionEn: string;
  deliverables: string[];
  deliverablesEn: string[];
}