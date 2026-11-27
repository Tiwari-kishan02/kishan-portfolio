"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { PROFILE } from "@/data/profile";

export default function Timeline() {
  const experiences = PROFILE.experience;

  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <p className="text-xs font-mono uppercase tracking-widest text-crimson-400 mb-2">Professional Background</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-3 tracking-tight">Work Experience</h2>
          <div className="w-16 h-1 mx-auto rounded-full bg-gradient-to-r from-crimson-600 via-crimson-500 to-crimson-700" />
        </AnimatedSection>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Vertical crimson timeline stem */}
          <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-crimson-700 via-crimson-900 to-transparent" />

          <div className="space-y-8 pl-10 sm:pl-16">
            {experiences.map((exp, index) => (
              <AnimatedSection key={index} delay={index * 0.15}>
                {/* Node icon */}
                <div className="absolute left-2 sm:left-6 -translate-x-1/2 w-8 h-8 rounded-full bg-surface-950 border-2 border-crimson-500 flex items-center justify-center text-crimson-400 shadow-glow-crimson">
                  <Briefcase size={14} />
                </div>

                {/* Experience Card */}
                <div className="glass glow-border-crimson rounded-2xl p-6 sm:p-8 hover:border-crimson-600/70 transition-all">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-100 mb-1">{exp.role}</h3>
                      <p className="text-sm font-semibold text-crimson-400">{exp.company}</p>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-crimson-950/70 border border-crimson-700/50 text-xs font-mono text-crimson-300">
                        <Calendar size={12} />
                        <span>{exp.period}</span>
                      </div>
                      <div className="inline-flex items-center gap-1 text-xs text-slate-400">
                        <MapPin size={12} className="text-slate-500" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bullet points */}
                  <ul className="space-y-2.5 mt-4">
                    {exp.description.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed font-light">
                        <span className="text-crimson-500 mt-1 shrink-0 font-bold">›</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
