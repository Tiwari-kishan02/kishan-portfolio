/** TypeScript types for all portfolio data entities. */

export interface Project {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  problem_statement?: string;
  tech_stack: string; // JSON array
  features: string;   // JSON array
  challenges?: string;
  live_url?: string;
  github_url?: string;
  category: "web" | "ai" | "security" | "game";
  status: "completed" | "in-progress";
  is_featured: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Skill {
  id: number;
  name: string;
  category: string;
  status: "Proficient" | "Intermediate" | "Basic" | "Learning";
  icon?: string;
  sort_order: number;
}

export interface Certification {
  id: number;
  title: string;
  issuer: string;
  issued_date?: string;
  credential_url?: string;
  badge_color: string;
  sort_order: number;
}

export interface DSATopic {
  id: number;
  name: string;
  status: "not-started" | "in-progress" | "completed";
  problems_solved: number;
  target_problems: number;
  sort_order: number;
}

export interface AWSService {
  id: number;
  service_name: string;
  status: string;
  sort_order: number;
}

export interface LearningData {
  total_problems_solved: number;
  aws_target_date: string;
  aws_overall_status: string;
  dsa_topics: DSATopic[];
  aws_services: AWSService[];
  updated_at: string;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  tags: string; // JSON array
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface BlogPostSummary {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  tags: string;
  published: boolean;
  created_at: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}
