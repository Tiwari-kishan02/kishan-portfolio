import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, ArrowLeft, Bot, Cpu, Cloud } from "lucide-react";
import { Github } from "@/components/ui/Icons";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { PROFILE } from "@/data/profile";

const project = PROFILE.projects.find((p) => p.slug === "chitti")!;

export const metadata: Metadata = {
  title: `${project.title} — ${PROFILE.name}`,
  description: project.tagline,
};

export default function ChittiPage() {
  return (
    <main className="min-h-screen pt-24 pb-20 px-6 bg-[#050505] text-slate-100">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-crimson-400 transition-colors mb-8"
        >
          <ArrowLeft size={14} /> Back to Projects
        </Link>

        {/* In Progress Banner */}
        <div className="mb-6 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-amber-950/30 border border-amber-600/40">
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
          <p className="text-xs sm:text-sm text-amber-300 font-semibold">
            Actively in Development: Model refinement, AWS infrastructure, and pipeline testing in progress
          </p>
        </div>

        {/* Hero */}
        <AnimatedSection className="mb-12">
          <div className="flex flex-wrap items-start gap-4 mb-6">
            <div className="p-4 rounded-2xl bg-crimson-950/60 border border-crimson-800/40 shadow-glow-crimson">
              <Bot size={40} className="text-crimson-400" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-950/80 text-amber-300 border border-amber-600/50">
                  {project.status}
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-black/60 text-slate-300 border border-white/10">
                  {project.category} · AI Security Assistant
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-2">
                {project.title}
              </h1>
              <p className="text-slate-400 text-lg">{project.tagline}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-crimson-600 text-white font-semibold text-sm hover:bg-crimson-500 transition-all shadow-glow-crimson"
            >
              <ExternalLink size={15} /> Visit Live Deployment
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-crimson-800/60 bg-black/40 text-slate-200 hover:border-crimson-500 hover:text-white transition-all text-sm"
            >
              <Github size={15} /> Source Code
            </a>
          </div>
        </AnimatedSection>

        {/* Problem */}
        <AnimatedSection className="glass glow-border-crimson rounded-2xl p-8 mb-10 bg-black/40">
          <h2 className="text-xl font-bold text-white mb-4">The Threat Landscape</h2>
          <p className="text-slate-300 leading-relaxed mb-3">{project.problem}</p>
          <p className="text-slate-400 leading-relaxed text-sm">{project.solution}</p>
        </AnimatedSection>

        {/* Tech Stack */}
        <AnimatedSection className="mb-10">
          <h2 className="text-xl font-bold text-white mb-4">Architecture Stack</h2>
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
          <h2 className="text-xl font-bold text-white mb-6">Microservice Architecture Features</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {project.features.map((feat, idx) => (
              <div
                key={idx}
                className="glass glow-border-crimson rounded-xl p-5 bg-black/40 border border-crimson-950/60"
              >
                <div className="text-crimson-400 mb-2">
                  {idx % 2 === 0 ? <Cpu size={16} /> : <Cloud size={16} />}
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
            {project.challenges.map((c, idx) => (
              <li key={idx} className="flex items-start gap-2 text-slate-300 text-sm leading-relaxed">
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
