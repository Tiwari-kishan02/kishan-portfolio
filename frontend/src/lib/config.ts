import { PROFILE } from "@/data/profile";

export const SITE_CONFIG = {
  name: PROFILE.name,
  headline: PROFILE.headline,
  title: `${PROFILE.name} | ${PROFILE.headline}`,
  description: PROFILE.summary,
  domain: PROFILE.domain,
  url: `https://${PROFILE.domain}`,
  email: PROFILE.email,
  github: PROFILE.github,
  linkedin: PROFILE.linkedin,
  cvPath: PROFILE.cvPath,
  location: PROFILE.location,
  roles: PROFILE.headlineRoles,

  projects: {
    aegis: PROFILE.projects[0]?.liveUrl || "https://aegis.kishantech.me",
    safetynet: PROFILE.projects[1]?.liveUrl || "https://safety.kishantech.me",
    chitti: PROFILE.projects[2]?.liveUrl || "https://chitti.kishantech.me",
    digitalSaathi: PROFILE.projects[3]?.liveUrl || "https://webapp.zaiddev.me",
    wumpusSokobanAI: PROFILE.projects[4]?.liveUrl || "",
    safetyNavigationAI: PROFILE.projects[4]?.liveUrl || "",
  },

  certifications: {
    awsGenAI: PROFILE.certifications[1]?.credentialUrl || "",
  },

  education: PROFILE.education[0],
  experience: PROFILE.experience,

  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000",
} as const;

export type SiteConfig = typeof SITE_CONFIG;
