import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PROFILE } from "@/data/profile";
import AegisPage from "../aegis/page";
import SafetyNetPage from "../safetynet/page";
import ChittiPage from "../chitti/page";
import DigitalSaathiPage from "../digital-saathi/page";
import WumpusSokobanPage from "../wumpus-sokoban-ai/page";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROFILE.projects.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROFILE.projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — ${PROFILE.name}`,
    description: project.tagline,
  };
}

export default async function ProjectSlugDispatcher({ params }: Props) {
  const { slug } = await params;

  switch (slug) {
    case "aegis":
      return <AegisPage />;
    case "safetynet":
      return <SafetyNetPage />;
    case "chitti":
      return <ChittiPage />;
    case "digital-saathi":
      return <DigitalSaathiPage />;
    case "wumpus-sokoban-ai":
    case "safety-navigation-ai":
      return <WumpusSokobanPage />;
    default:
      notFound();
  }
}
