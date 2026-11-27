import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, ArrowLeft, Shield, MapPin, Phone, Lock, Server, AlertTriangle } from "lucide-react";
import AegisDemoPhone from "@/components/projects/AegisDemoPhone";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { PROFILE } from "@/data/profile";

const project = PROFILE.projects.find((p) => p.slug === "aegis")!;

export const metadata: Metadata = {
  title: `${project.title} — ${PROFILE.name}`,
  description: project.tagline,
};

export default function AegisPage() {
  return (
    <main className="min-h-screen pt-24 pb-20 px-6 bg-[#050505] text-slate-100">
      <div className="max-w-5xl mx-auto">
        {/* Back */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-crimson-400 transition-colors mb-8"
        >
          <ArrowLeft size={14} /> Back to Projects
        </Link>

        {/* Hero */}
        <AnimatedSection className="mb-12">
          <div className="flex flex-wrap items-start gap-4 mb-6">
            <div className="p-4 rounded-2xl bg-crimson-950/60 border border-crimson-800/40 shadow-glow-crimson">
              <Shield size={40} className="text-crimson-400" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-crimson-950/80 text-crimson-300 border border-crimson-700/50">
                  {project.status}
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-black/60 text-slate-300 border border-white/10">
                  {project.category} · Safety System
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-2">
                {project.title}
              </h1>
              <p className="text-slate-400 text-lg">{project.tagline}</p>
            </div>
          </div>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-crimson-600 text-white font-semibold text-sm hover:bg-crimson-500 transition-all shadow-glow-crimson"
          >
            <ExternalLink size={15} />
            Visit Live Site
          </a>
        </AnimatedSection>

        {/* Problem statement */}
        <AnimatedSection className="glass glow-border-crimson rounded-2xl p-8 mb-10 bg-black/40">
          <h2 className="text-xl font-bold text-white mb-4">The Problem Statement</h2>
          <p className="text-slate-300 leading-relaxed mb-3">
            {project.problem}
          </p>
          <p className="text-slate-400 leading-relaxed text-sm">
            {project.description}
          </p>
        </AnimatedSection>

        {/* Tech stack */}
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

        {/* Interactive Demo */}
        <AnimatedSection className="mb-14">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-xs font-mono uppercase tracking-widest text-crimson-500">
              Interactive Prototype
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1 mb-2">
              Aegis Interactive Simulation
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm">
              Operate the phone demo below. Authenticate with email, test the dispatch triggers, and inspect simulated dispatch telemetry.
              <span className="block mt-1 text-crimson-400 font-medium">
                Demo mode: No actual emergency dispatch occurs.
              </span>
            </p>
          </div>

          <div className="flex justify-center">
            <AegisDemoPhone />
          </div>
        </AnimatedSection>

        {/* Architecture */}
        <AnimatedSection className="glass glow-border-crimson rounded-2xl p-8 mb-10 bg-black/40">
          <h2 className="text-xl font-bold text-white mb-6">System Architecture</h2>
          <div className="flex flex-col items-center gap-3">
            {[
              "User Client (Email Authentication / Biometric Session)",
              "Flask REST Controller & Session Token Validation",
              "Panic Event Trigger (Cab / Police / Ambulance)",
              "HTML5 Geolocation API Telemetry Capture",
              "Haversine Spatial Proximity Algorithm (Nearest Station Lookup)",
              "Emergency Dispatch Pipeline & Dispatch ID Generation",
              "Simulated Police Telemetry Monitor Acknowledgement",
            ].map((step, i, arr) => (
              <div key={step} className="flex flex-col items-center w-full max-w-md">
                <div className="w-full px-4 py-3 rounded-xl glass border border-crimson-800/40 text-center text-xs sm:text-sm text-slate-200 font-medium">
                  {step}
                </div>
                {i < arr.length - 1 && <div className="w-px h-5 bg-crimson-600/50" />}
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Features */}
        <AnimatedSection className="mb-10">
          <h2 className="text-xl font-bold text-white mb-6">Core Safety Capabilities</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.features.map((feat, idx) => (
              <div
                key={idx}
                className="glass glow-border-crimson rounded-xl p-5 bg-black/40 border border-crimson-950/60"
              >
                <div className="text-crimson-400 mb-2">
                  <Shield size={16} />
                </div>
                <h3 className="font-semibold text-white text-sm mb-1">{feat}</h3>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Privacy & Safety */}
        <AnimatedSection className="glass border border-crimson-800/40 rounded-2xl p-8 mb-10 bg-black/40 shadow-glow-crimson">
          <div className="flex items-center gap-2 mb-4">
            <Lock size={18} className="text-crimson-400" />
            <h2 className="text-xl font-bold text-white">Privacy &amp; Safety by Design</h2>
          </div>
          <ul className="space-y-3">
            {[
              "Explicit user authorization before any location telemetry is captured or evaluated.",
              "Strict HTTPS transport encryption enforcing HSTS and modern cipher suites.",
              "Ephemeral location processing: user coordinates are routed solely for dispatch resolution and never stored in plain text.",
              "Zero automatic third-party ad tracking or analytics beacons.",
              "Immediate local session purge upon alert resolution or user logout.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-slate-300">
                <span className="text-crimson-400 mt-0.5 flex-shrink-0">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </AnimatedSection>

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
