"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import ProgressBar from "@/components/ui/ProgressBar";
import { BookOpen, Cloud, CheckCircle2, Clock, ArrowRight, ShieldCheck, Cpu } from "lucide-react";
import { PROFILE } from "@/data/profile";

type JourneyTab = "dsa" | "cloud-devops";

export default function LearningJourney() {
  const [activeTab, setActiveTab] = useState<JourneyTab>("dsa");
  const { dsaLanguage, dsaSolvedReal, dsaTopics, cloudDevops } = PROFILE.learningJourney;

  return (
    <section id="learning" className="py-24 px-6 relative">
      {/* Background ambient red glow */}
      <div
        className="absolute top-1/3 right-0 w-96 h-96 pointer-events-none rounded-full blur-[150px] opacity-15"
        style={{ background: "#e5383b" }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <AnimatedSection className="text-center mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-crimson-400 mb-2">Technical Growth</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-3 tracking-tight">Learning Journey</h2>
          <div className="w-16 h-1 mx-auto rounded-full bg-gradient-to-r from-crimson-600 via-crimson-500 to-crimson-700 mb-4" />
          <p className="text-slate-400 text-sm max-w-lg mx-auto">
            Transparent tracking of problem-solving practice in {dsaLanguage} and my hands-on cloud learning pathway.
          </p>
        </AnimatedSection>

        {/* Two-Tab Switcher */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-2xl glass glow-border-crimson bg-surface-950/80 border border-crimson-900/50">
            <button
              onClick={() => setActiveTab("dsa")}
              className={`relative flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-mono uppercase tracking-wider transition-all duration-300 ${
                activeTab === "dsa"
                  ? "text-white font-bold"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {activeTab === "dsa" && (
                <motion.div
                  layoutId="journey-active-tab"
                  className="absolute inset-0 rounded-xl bg-crimson-700/80 shadow-glow-crimson border border-crimson-500/60"
                  style={{ zIndex: -1 }}
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <BookOpen size={16} className={activeTab === "dsa" ? "text-white" : "text-crimson-400"} />
              <span>DSA in {dsaLanguage}</span>
            </button>

            <button
              onClick={() => setActiveTab("cloud-devops")}
              className={`relative flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-mono uppercase tracking-wider transition-all duration-300 ${
                activeTab === "cloud-devops"
                  ? "text-white font-bold"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {activeTab === "cloud-devops" && (
                <motion.div
                  layoutId="journey-active-tab"
                  className="absolute inset-0 rounded-xl bg-crimson-700/80 shadow-glow-crimson border border-crimson-500/60"
                  style={{ zIndex: -1 }}
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <Cloud size={16} className={activeTab === "cloud-devops" ? "text-white" : "text-crimson-400"} />
              <span>Cloud &amp; DevOps</span>
            </button>
          </div>
        </div>

        {/* Tab Content Panels */}
        <AnimatePresence mode="wait">
          {activeTab === "dsa" ? (
            /* TAB 1: DSA IN C++ */
            <motion.div
              key="dsa-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="glass glow-border-crimson rounded-2xl p-6 sm:p-8 space-y-6"
            >
              {/* Header metrics card */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/5">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-crimson-950/80 border border-crimson-700/60 text-crimson-400 shadow-glow-crimson">
                    <BookOpen size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-100">
                      Data Structures &amp; Algorithms ({dsaLanguage})
                    </h3>
                    <p className="text-xs font-mono text-slate-400 mt-0.5">
                      LeetCode practice tracker · Target: continuous problem solving
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 px-5 py-2.5 rounded-xl bg-surface-900 border border-crimson-800/50 shadow-md">
                  <span className="text-3xl font-black font-mono text-gradient-crimson">
                    {dsaSolvedReal}
                  </span>
                  <div className="text-[11px] leading-tight text-slate-300 uppercase font-mono">
                    Problems Solved
                    <br />
                    <span className="text-crimson-400 text-[10px]">on LeetCode</span>
                  </div>
                </div>
              </div>

              {/* Notice regarding estimated distribution */}
              <div className="p-3.5 rounded-xl bg-surface-900/60 border border-white/5 text-xs text-slate-400 font-mono flex items-center justify-between">
                <span>
                  Real total: <strong className="text-slate-200">{dsaSolvedReal} problems solved</strong> in {dsaLanguage}.
                </span>
                <span className="text-slate-500 text-[11px] hidden sm:inline">
                  *Topic breakdown figures below are editable estimates
                </span>
              </div>

              {/* Topics Grid */}
              <div className="grid md:grid-cols-2 gap-4 pt-2">
                {dsaTopics.map((topic) => {
                  const percentage = Math.round((topic.solved / topic.total) * 100);
                  return (
                    <div
                      key={topic.name}
                      className="p-4 rounded-xl bg-surface-900/70 border border-white/5 hover:border-crimson-900/50 transition-colors space-y-2"
                    >
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-200 font-semibold">{topic.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-slate-400">
                            {topic.solved} / {topic.total} ({percentage}%)
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${
                              topic.status === "Completed"
                                ? "bg-crimson-950/70 text-crimson-300 border-crimson-700/60"
                                : topic.status === "In Progress"
                                ? "bg-amber-950/40 text-amber-300 border-amber-700/50"
                                : "bg-surface-800 text-slate-500 border-white/5"
                            }`}
                          >
                            {topic.status}
                          </span>
                        </div>
                      </div>
                      <ProgressBar value={topic.solved} max={topic.total} animate />
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            /* TAB 2: CLOUD & DEVOPS */
            <motion.div
              key="cloud-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {/* 1. DONE / USING */}
              <div className="glass glow-border-crimson rounded-2xl p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-crimson-950/80 border border-crimson-700/60 text-crimson-400">
                      <CheckCircle2 size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-100 text-base">
                        {cloudDevops.doneUsing.title}
                      </h3>
                      <p className="text-xs font-mono text-slate-400">
                        {cloudDevops.doneUsing.description}
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-crimson-950/80 border border-crimson-700/60 text-xs font-mono text-crimson-300 uppercase tracking-wider">
                    Done / Using
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5 mt-3">
                  {cloudDevops.doneUsing.items.map((item) => (
                    <span
                      key={item}
                      className="px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium border border-crimson-800/40 bg-surface-900 text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* 2. IN PROGRESS */}
              <div className="glass glow-border-crimson rounded-2xl p-6 sm:p-7 border-l-4 border-l-crimson-500">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-amber-950/50 border border-amber-600/60 text-amber-400">
                      <Clock size={20} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-slate-100 text-base">
                          AWS Certified Cloud Practitioner (CLF-C02)
                        </h3>
                        <span className="text-xs font-mono px-2 py-0.5 rounded bg-crimson-950/80 text-crimson-300 border border-crimson-700/50">
                          Target: {cloudDevops.inProgress.target}
                        </span>
                      </div>
                      <p className="text-xs font-mono text-slate-400 mt-1">
                        {cloudDevops.inProgress.description}
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-amber-950/60 border border-amber-700/60 text-xs font-mono text-amber-300 uppercase tracking-wider">
                    In Progress
                  </span>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                    AWS Services Currently Learning:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {cloudDevops.inProgress.services.map((svc) => (
                      <span
                        key={svc}
                        className="px-3 py-1 rounded-lg text-xs font-mono font-medium border border-white/10 bg-surface-900 text-slate-300 hover:border-crimson-500 hover:text-white transition-colors"
                      >
                        {svc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3. NEXT PHASE */}
              <div className="glass glow-border-crimson rounded-2xl p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-surface-900 border border-crimson-800/40 text-crimson-400">
                      <ArrowRight size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-100 text-base">
                        {cloudDevops.nextPhase.title}
                      </h3>
                      <p className="text-xs font-mono text-slate-400 mt-0.5">
                        {cloudDevops.nextPhase.description}
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-surface-900 border border-crimson-700/60 text-xs font-mono text-crimson-300 uppercase tracking-wider font-semibold">
                    {cloudDevops.nextPhase.label}
                  </span>
                </div>

                <div className="space-y-2.5 mt-3">
                  {cloudDevops.nextPhase.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-surface-900/60 border border-white/5 flex items-center gap-3 text-xs text-slate-300 font-mono"
                    >
                      <span className="w-2 h-2 rounded-full bg-crimson-500" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Honesty note */}
                <p className="text-[11px] font-mono text-slate-500 mt-4 border-t border-white/5 pt-3">
                  Note: Foundation learning phase. No claim of production proficiency in Docker, CI/CD, Kubernetes, or Terraform.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
