export type CollectionFilter =
  | 'All'
  | 'AI/ML'
  | 'Robotics & Embedded'
  | 'Web & Backend'
  | 'Databases';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface StoreProject {
  id: string;
  sku: string;
  title: string;
  tagline: string;
  category: Exclude<CollectionFilter, 'All'>;
  collections: Exclude<CollectionFilter, 'All'>[];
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

export interface AchievementEntry {
  title: string;
  date: string;
  detail: string;
}

export interface SkillGroup {
  category: Exclude<CollectionFilter, 'All'>;
  items: string[];
}

export interface PortfolioData {
  announcement: string;
  profile: {
    name: string;
    brand: string;
    education: string;
    headline: string;
    subhead: string;
    bio: string;
    email: string;
    github: string;
    linkedin: string;
    resumeUrl: string;
  };
  roles: RoleEntry[];
  achievements: AchievementEntry[];
  skillGroups: SkillGroup[];
  projects: StoreProject[];
}
