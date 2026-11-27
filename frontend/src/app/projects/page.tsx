import type { Metadata } from "next";
import Projects from "@/components/sections/Projects";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Projects",
  description: `Explore projects built by ${SITE_CONFIG.name} — women safety systems, ML security tools, educational apps, and AI games.`,
};

export default function ProjectsPage() {
  return (
    <div className="pt-20">
      <Projects />
    </div>
  );
}
