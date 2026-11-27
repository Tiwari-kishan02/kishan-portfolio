import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Gamepad2, Brain, Sparkles, ExternalLink } from "lucide-react";
import { Github } from "@/components/ui/Icons";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { PROFILE } from "@/data/profile";

const project = PROFILE.projects.find((p) => p.slug === "wumpus-sokoban-ai")!;

export const metadata: Metadata = {
  title: `${project.title} — ${PROFILE.name}`,
  description: project.tagline,
};

export default function WumpusSokobanPage() {
  return (
    <main className="min-h-screen pt-24 pb-20 px-6 bg-[#050505] text-slate-100">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-crimson-400 transition-colors mb-8"
        >
          <ArrowLeft size={14} /> Back to Projects
        </Link>

        {/* Hero Banner */}
        <AnimatedSection className="mb-12">
          <div className="flex flex-wrap items-start gap-4 mb-6">
            <div className="p-4 rounded-2xl bg-crimson-950/60 border border-crimson-800/40 shadow-glow-crimson">
              <Gamepad2 size={40} className="text-crimson-400" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-crimson-950/80 text-crimson-300 border border-crimson-700/50">
                  {project.status}
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-black/60 text-slate-300 border border-white/10">
                  {project.category}
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-2 text-white">
                {project.title}
              </h1>
              <p className="text-slate-400 text-lg">{project.tagline}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-crimson-600 text-white font-semibold text-sm hover:bg-crimson-500 transition-all shadow-glow-crimson"
              >
                <ExternalLink size={15} /> Visit Live Site
              </a>
            ) : (
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-900 border border-amber-600/40 text-amber-300 text-xs font-mono">
                <span>Not hosted yet · Live demo coming soon</span>
              </div>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-crimson-800/60 bg-black/40 text-slate-200 hover:border-crimson-500 hover:text-white transition-all text-sm"
            >
              <Github size={15} /> View Source on GitHub
            </a>
          </div>
        </AnimatedSection>

        {/* Problem Statement */}
        <AnimatedSection className="glass glow-border-crimson rounded-2xl p-8 mb-10 bg-black/40">
          <h2 className="text-xl font-bold text-white mb-4">The Problem</h2>
          <p className="text-slate-300 leading-relaxed">{project.problem}</p>
        </AnimatedSection>

        {/* Tech Stack */}
        <AnimatedSection className="mb-10">
          <h2 className="text-xl font-bold text-white mb-4">Tech Stack &amp; Algorithms</h2>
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
                  {i % 2 === 0 ? <Brain size={18} /> : <Sparkles size={18} />}
                </div>
                <h3 className="font-semibold text-white text-sm mb-1">{feat}</h3>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Challenges & Learnings */}
        <AnimatedSection className="glass glow-border-crimson rounded-2xl p-8 bg-black/40">
          <h2 className="text-xl font-bold text-white mb-4">Engineering Challenges &amp; Learnings</h2>
          <ul className="space-y-3">
            {project.challenges.map((c, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-300 text-sm leading-relaxed">
                <span className="text-crimson-400 mt-1 font-bold">•</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </AnimatedSection>
      </div>
    </main>
  );
}
