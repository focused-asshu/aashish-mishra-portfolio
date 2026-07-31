export interface Project {
  id: string;
  name: string;
  expandedName?: string;
  repository: string;
  demoUrl?: string;
  description: string;
  tags: string[];
  type: 'software' | 'publication';
  featured?: boolean;
}

export interface Credential {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description?: string;
  type: 'education' | 'certification' | 'publication';
  badge?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}
