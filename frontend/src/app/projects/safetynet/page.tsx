import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Shield, Search, Zap } from "lucide-react";
import ProjectHeaderActions from "@/components/projects/ProjectHeaderActions";
import ProjectGallery from "@/components/projects/ProjectGallery";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { PROFILE } from "@/data/profile";

const project = PROFILE.projects.find((p) => p.slug === "safetynet")!;

export const metadata: Metadata = {
  title: project.title,
  description: project.tagline,
};

export default function SafetyNetPage() {
  return (
    <main className="min-h-screen pt-24 pb-28 px-6 bg-[#050505] text-slate-100">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-crimson-400 transition-colors mb-8"
        >
          <ArrowLeft size={14} /> Back to Projects
        </Link>

        {/* Hero */}
        <AnimatedSection className="mb-10">
          <div className="flex flex-wrap items-start gap-4 mb-4">
            <div className="p-4 rounded-2xl bg-crimson-950/60 border border-crimson-800/40 shadow-glow-crimson">
              <Shield size={40} className="text-crimson-400" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-crimson-950/80 text-crimson-300 border border-crimson-700/50">
                  {project.status}
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-black/60 text-slate-300 border border-white/10">
                  {project.category} · Scam &amp; Phishing Detection
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-2">
                {project.title}
              </h1>
              <p className="text-slate-400 text-lg">{project.tagline}</p>
            </div>
          </div>

          {/* Action buttons (Live Demo + GitHub) with sticky mobile bar */}
          <ProjectHeaderActions project={project} />
        </AnimatedSection>

        {/* Problem */}
        <AnimatedSection className="glass glow-border-crimson rounded-2xl p-8 mb-10 bg-black/40">
          <h2 className="text-xl font-bold text-white mb-4">The Problem Statement</h2>
          <p className="text-slate-300 leading-relaxed mb-3">{project.problem}</p>
          <p className="text-slate-400 leading-relaxed text-sm">{project.description}</p>
        </AnimatedSection>

        {/* Tech Stack */}
        <AnimatedSection className="mb-10">
          <h2 className="text-xl font-bold text-white mb-4">Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((t) => (
              <span
                key={t}
                className="px-4 py-2 rounded-xl glass border border-crimson-950/60 text-sm text-slate-200 font-mono"
              >
                {t}
              </span>
            ))}
          </div>
        </AnimatedSection>

        {/* Features */}
        <AnimatedSection className="mb-10">
          <h2 className="text-xl font-bold text-white mb-6">Threat Analysis Engine</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {project.features.map((feat, idx) => (
              <div
                key={idx}
                className="glass glow-border-crimson rounded-xl p-5 bg-black/40 border border-crimson-950/60"
              >
                <div className="text-crimson-400 mb-2">
                  {idx % 2 === 0 ? <Search size={16} /> : <Zap size={16} />}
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
          <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
            {project.challenges.map((c, idx) => (
              <p key={idx}>
                <span className="text-crimson-400 font-semibold">• </span>
                {c}
              </p>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </main>
  );
}
