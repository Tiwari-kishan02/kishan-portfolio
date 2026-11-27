import { PROFILE } from "@/data/profile";

export const PROJECTS = PROFILE.projects.map((p) => ({
  id: p.id,
  slug: p.slug,
  title: p.title,
  tagline: p.tagline,
  description: p.description,
  problem_statement: p.problem,
  tech_stack: p.techStack,
  features: p.features,
  challenges: p.challenges.join(" "),
  live_url: p.liveUrl,
  github_url: p.githubUrl,
  category: p.category,
  status: p.status === "Completed" ? ("completed" as const) : ("in-progress" as const),
  is_featured: p.isFeatured ?? true,
  sort_order: p.id,
}));

export type ProjectData = typeof PROJECTS[number];
