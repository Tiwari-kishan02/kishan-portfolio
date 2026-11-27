"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SkillCard from "@/components/ui/SkillCard";
import { SKILLS } from "@/content/skills";

const CATEGORIES = [
  "All",
  "Languages",
  "Full-Stack Web",
  "AI / ML",
  "Cloud & Tools",
  "Fundamentals",
];

export default function Skills() {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? SKILLS : SKILLS.filter((s) => s.category === active);

  return (
    <section id="skills" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-crimson-400 mb-2">Technical Toolkit</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-3 tracking-tight">Skills &amp; Technologies</h2>
          <div className="w-16 h-1 mx-auto rounded-full bg-gradient-to-r from-crimson-600 via-crimson-500 to-crimson-700 mb-4" />
          <p className="text-slate-400 text-sm max-w-md mx-auto">
            Practical skills in full-stack web development, AI integration, backend APIs, and systems engineering.
          </p>
        </AnimatedSection>

        {/* Filter tabs */}
        <AnimatedSection delay={0.1} className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => {
            const count = cat === "All" ? SKILLS.length : SKILLS.filter((s) => s.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-200 border ${
                  active === cat
                    ? "text-white border-crimson-500 bg-crimson-950/80 shadow-glow-crimson"
                    : "text-slate-400 hover:text-slate-200 border-white/5 glass hover:border-crimson-900/40"
                }`}
              >
                {cat}
                <span className={`ml-1.5 ${active === cat ? "text-crimson-300 font-bold" : "text-slate-500"}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </AnimatedSection>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {filtered.map((skill, i) => (
              <SkillCard key={skill.id} skill={skill} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
