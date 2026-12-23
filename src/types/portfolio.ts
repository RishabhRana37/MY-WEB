export type CollectionFilter = 'All' | 'AI' | 'Robotics' | 'Web' | 'Hardware';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface StoreProject {
  id: string;
  sku: string;
  title: string;
  tagline: string;
  category: 'AI' | 'Robotics' | 'Web' | 'Hardware';
  collections: CollectionFilter[];
  priceLabel: string;
  accent: string;
  coverGradient: string;
  variants: string[];
  problem: string;
  build: string;
  results: string[];
  links: ProjectLink[];
  featured: boolean;
  lab?: boolean;
}

export interface RoleEntry {
  org: string;
  title: string;
  period: string;
  detail: string;
}

export interface PortfolioData {
  announcement: string;
  profile: {
    name: string;
    brand: string;
    role: string;
    pitch: string;
    bio: string;
    email: string;
    github: string;
    linkedin: string;
    resumeUrl: string;
  };
  roles: RoleEntry[];
  projects: StoreProject[];
}
