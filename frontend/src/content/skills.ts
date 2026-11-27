import { PROFILE } from "@/data/profile";
import type { Skill } from "@/types";

export const SKILLS: Skill[] = PROFILE.skills.map((s, idx) => ({
  id: idx + 1,
  name: s.name,
  category: s.category,
  status: s.status,
  icon: s.category.toLowerCase(),
  sort_order: idx + 1,
}));
