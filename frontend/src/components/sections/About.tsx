"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import { Mail, MapPin, GraduationCap, Code2, Terminal as TerminalIcon, Calendar, Languages } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/Icons";
import { PROFILE } from "@/data/profile";

const STATS = [
  { label: "Graduating", value: PROFILE.stats.graduatingYear, icon: <GraduationCap size={16} /> },
  { label: "Location", value: PROFILE.location, icon: <MapPin size={16} /> },
  { label: "Focus", value: "Full-Stack & ML", icon: <Code2 size={16} /> },
  { label: "B.Sc. IT CGPA", value: "7.50 / 10.0", icon: <TerminalIcon size={16} /> },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 relative">
      {/* Background glow accent */}
      <div
        className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 pointer-events-none rounded-full blur-[140px] opacity-15"
        style={{ background: "#c1121f" }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <AnimatedSection className="text-center mb-16">
          <p className="text-xs font-mono uppercase tracking-widest text-crimson-400 mb-2">Introduction</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-3 tracking-tight">About Me</h2>
          <div className="w-16 h-1 mx-auto rounded-full bg-gradient-to-r from-crimson-600 via-crimson-500 to-crimson-700" />
        </AnimatedSection>

        <div className="grid md:grid-cols-12 gap-12 items-start">
          {/* Left: Avatar + Social links (md:col-span-4) */}
          <AnimatedSection direction="left" className="md:col-span-4 flex flex-col items-center md:items-start gap-6">
            {/* Avatar frame with blood-red glow */}
            <div className="relative group">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl bg-gradient-to-br from-surface-900 via-crimson-950/70 to-surface-950 flex flex-col items-center justify-center border border-crimson-700/40 shadow-glow-crimson relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#c1121f_1px,transparent_1px)] [background-size:16px_16px] opacity-25" />
                <span className="text-6xl font-black font-mono text-gradient-crimson relative z-10">KT</span>
                <span className="text-[11px] font-mono uppercase tracking-widest text-crimson-300/80 mt-2 relative z-10">
                  {PROFILE.name}
                </span>
              </div>
              <div className="absolute -bottom-3 -right-3 px-3 py-1 bg-surface-900/90 border border-crimson-600/60 rounded-xl flex items-center gap-1.5 shadow-lg">
                <span className="w-2 h-2 rounded-full bg-crimson-500 animate-pulse" />
                <span className="text-slate-200 text-xs font-mono">B.Sc. IT</span>
              </div>
            </div>

            {/* Social links */}
            <div className="flex flex-col gap-3 w-full mt-2">
              {[
                { href: PROFILE.github, icon: <Github size={16} />, label: "GitHub", display: "Tiwari-kishan02" },
                { href: PROFILE.linkedin, icon: <Linkedin size={16} />, label: "LinkedIn", display: "kishan-tiwari" },
                { href: `mailto:${PROFILE.email}`, icon: <Mail size={16} />, label: "Email", display: PROFILE.email },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-slate-400 hover:text-crimson-300 transition-colors p-2 rounded-lg hover:bg-crimson-950/20 border border-transparent hover:border-crimson-900/30 group"
                >
                  <span className="text-crimson-500 group-hover:text-crimson-400 transition-colors">{s.icon}</span>
                  <span className="truncate">{s.display}</span>
                </a>
              ))}
            </div>

            {/* Spoken Languages Card */}
            <div className="w-full glass glow-border-crimson rounded-xl p-4 mt-2">
              <div className="flex items-center gap-2 text-crimson-400 mb-2.5">
                <Languages size={15} />
                <span className="text-xs font-mono uppercase tracking-wider text-slate-300">Spoken Languages</span>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                {PROFILE.spokenLanguages.map((lang, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-surface-900 border border-white/5 font-mono text-slate-300"
                  >
                    {lang.language} <span className="text-crimson-400 text-[10px]">({lang.proficiency})</span>
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Right: Bio & Education Grid (md:col-span-8) */}
          <AnimatedSection direction="right" className="md:col-span-8 flex flex-col gap-8">
            <div className="space-y-4 text-slate-300 leading-relaxed font-light text-base sm:text-lg">
              <p>{PROFILE.summary}</p>
              <p className="text-crimson-300 font-mono text-sm sm:text-base border-l-2 border-crimson-500 pl-3">
                {PROFILE.aboutHonestNote}
              </p>
            </div>

            {/* Quick stats pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {STATS.map((s, i) => (
                <div key={i} className="glass glow-border-crimson rounded-xl p-3.5">
                  <div className="flex items-center gap-1.5 text-crimson-400 mb-1">
                    {s.icon}
                    <span className="text-[11px] text-slate-400 uppercase tracking-wider">{s.label}</span>
                  </div>
                  <p className="text-slate-100 font-semibold text-sm">{s.value}</p>
                </div>
              ))}
            </div>

            {/* Formal Education Card */}
            <div className="glass glow-border-crimson rounded-2xl p-6 relative overflow-hidden">
              <div className="flex items-center gap-2 mb-4 text-crimson-400">
                <GraduationCap size={20} />
                <h3 className="text-base font-bold text-slate-100 uppercase tracking-wide">Education &amp; Qualifications</h3>
              </div>

              <div className="space-y-4">
                {/* Degree */}
                {PROFILE.education.map((edu, idx) => (
                  <div key={idx} className="border-l-2 border-crimson-500 pl-4 py-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-semibold text-slate-100 text-sm">{edu.degree}</h4>
                      <span className="text-xs font-mono text-crimson-400 bg-crimson-950/60 px-2.5 py-0.5 rounded-full border border-crimson-800/40">
                        {edu.timeline}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      {edu.institution} · <span className="text-slate-300">{edu.university}</span>
                    </p>
                    {edu.score && (
                      <p className="text-xs font-mono text-crimson-300 mt-1 font-medium">{edu.score}</p>
                    )}
                  </div>
                ))}

                {/* Prior Qualifications */}
                <div className="pt-2 border-t border-white/5 flex flex-wrap gap-4 text-xs">
                  {PROFILE.priorEducation.map((p, i) => (
                    <div key={i} className="flex items-center gap-2 text-slate-400">
                      <Calendar size={13} className="text-crimson-500" />
                      <span>{p.qualification}:</span>
                      <span className="font-mono text-slate-200 font-semibold">{p.year}</span>
                      {p.board && <span className="text-slate-500">({p.board})</span>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
