"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Timeline() {
  const experiences = PROFILE.experience;
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 82%", "end 58%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <SectionHeading eyebrow="Professional Background" title="Work Experience" className="mb-16" />

        {/* Experience Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Subtle track behind the drawn line */}
          <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-0.5 bg-white/10" aria-hidden="true" />

          {/* Self-drawing crimson timeline stem */}
          <motion.div
            style={{ scaleY: lineScaleY, transformOrigin: "top" }}
            className="absolute left-4 sm:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-crimson-500 via-crimson-600 to-crimson-900 shadow-[0_0_12px_rgba(229,56,59,0.55)]"
            aria-hidden="true"
          />

          <div className="space-y-8 pl-12 sm:pl-20">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: index * 0.12, ease: EASE_EDITORIAL }}
                className="relative"
              >
                {/* Node icon aligned directly on the stem */}
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: index * 0.12 + 0.1, ease: EASE_EDITORIAL }}
                  className="absolute -left-8 sm:-left-12 top-6 -translate-x-1/2 w-8 h-8 rounded-full bg-surface-950 border-2 border-crimson-500 flex items-center justify-center text-crimson-400 shadow-glow-crimson"
                >
                  <Briefcase size={14} />
                </motion.div>

                {/* Experience Card */}
                <div className="glass glow-border-crimson rounded-2xl p-6 sm:p-8 hover:border-crimson-600/70 transition-all">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-[#f5f5f7] mb-1">{exp.role}</h3>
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
                      <li key={pIdx} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed font-normal">
                        <span className="text-crimson-500 mt-0.5 shrink-0 font-bold">›</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
