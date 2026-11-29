import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Gamepad2, Brain, Sparkles } from "lucide-react";
import ProjectHeaderActions from "@/components/projects/ProjectHeaderActions";
import ProjectGallery from "@/components/projects/ProjectGallery";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { PROFILE } from "@/data/profile";

const project = PROFILE.projects.find((p) => p.slug === "wumpus-sokoban-ai")!;

export const metadata: Metadata = {
  title: project.title,
  description: project.tagline,
};

export default function WumpusSokobanPage() {
  return (
    <main className="min-h-screen pt-24 pb-28 px-6 bg-[#050505] text-slate-100">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-crimson-400 transition-colors mb-8"
        >
          <ArrowLeft size={14} /> Back to Projects
        </Link>

        {/* Hero Banner */}
        <AnimatedSection className="mb-10">
          <div className="flex flex-wrap items-start gap-4 mb-4">
            <div className="p-4 rounded-2xl bg-crimson-950/60 border border-crimson-800/40 shadow-glow-crimson">
              <Gamepad2 size={40} className="text-crimson-400" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-crimson-950/80 text-crimson-300 border border-crimson-700/50">
                  {project.status}
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-surface-900 text-amber-300 border border-amber-600/50">
                  Not hosted yet
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-black/60 text-slate-300 border border-white/10">
                  {project.category} · AI &amp; Games
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-2 text-white">
                {project.title}
              </h1>
              <p className="text-slate-400 text-lg">{project.tagline}</p>
            </div>
          </div>

          {/* Action buttons (Live Demo + GitHub) with sticky mobile bar */}
          <ProjectHeaderActions project={project} />
        </AnimatedSection>

        {/* Problem Statement */}
        <AnimatedSection className="glass glow-border-crimson rounded-2xl p-8 mb-10 bg-black/40">
          <h2 className="text-xl font-bold text-white mb-4">The Problem Statement</h2>
          <p className="text-slate-300 leading-relaxed mb-3">{project.problem}</p>
          <p className="text-slate-400 leading-relaxed text-sm">{project.solution}</p>
        </AnimatedSection>

        {/* Tech Stack */}
        <AnimatedSection className="mb-10">
          <h2 className="text-xl font-bold text-white mb-4">Tech Stack &amp; Tools</h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((t) => (
              <span
                key={t}
                className="px-4 py-2 rounded-xl glass border border-crimson-900/40 text-sm text-slate-200 font-mono"
              >
                {t}
              </span>
            ))}
          </div>
        </AnimatedSection>

        {/* Features */}
        <AnimatedSection className="mb-10">
          <h2 className="text-xl font-bold text-white mb-6">Key Engineering Features</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {project.features.map((feat, i) => (
              <div
                key={i}
                className="glass glow-border-crimson rounded-xl p-5 bg-black/40 border border-crimson-950/60"
              >
                <div className="text-crimson-400 mb-2">
                  {i % 2 === 0 ? <Brain size={16} /> : <Sparkles size={16} />}
                </div>
                <h3 className="font-semibold text-white text-sm mb-1">{feat}</h3>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Optional Gallery */}
        <ProjectGallery screenshots={project.screenshots} projectTitle={project.title} />

        {/* Challenges & Learnings */}
        <AnimatedSection className="glass glow-border-crimson rounded-2xl p-8 bg-black/40">
          <h2 className="text-xl font-bold text-white mb-4">Engineering Challenges &amp; Learnings</h2>
          <ul className="space-y-3">
            {project.challenges.map((c, i) => (
              <li key={i} className="flex items-start gap-2 text-slate-300 text-sm leading-relaxed">
                <span className="text-crimson-400 font-bold">•</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </AnimatedSection>
      </div>
    </main>
  );
}
