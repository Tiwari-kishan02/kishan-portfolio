"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import ProgressBar from "@/components/ui/ProgressBar";
import { BookOpen, Cloud, CheckCircle2, Clock, ArrowRight, ShieldCheck, Cpu, ExternalLink } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { getDsaTopicStatus } from "@/lib/dsa";

type JourneyTab = "dsa" | "cloud-devops";

export default function LearningJourney() {
  const [activeTab, setActiveTab] = useState<JourneyTab>("dsa");
  const { dsaLanguage, dsaSolvedReal, dsaTopics = [], leetcodeUrl, cloudDevops } = PROFILE.learningJourney;
  const roadmapRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: roadmapRef,
    offset: ["start 85%", "end 55%"],
  });
  const roadmapLineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="learning" className="py-24 px-6 relative">
      {/* Background ambient red glow */}
      <div
        className="absolute top-1/3 right-0 w-96 h-96 pointer-events-none rounded-full blur-[150px] opacity-15"
        style={{ background: "#e5383b" }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <SectionHeading
          eyebrow="Technical Growth"
          title="Learning Journey"
          subtitle={`Transparent tracking of problem-solving practice in ${dsaLanguage} and my hands-on cloud learning pathway.`}
          className="mb-10"
        />

        {/* Two-Tab Switcher */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-2xl glass glow-border-crimson bg-surface-950/80 border border-crimson-900/50">
            <button
              onClick={() => setActiveTab("dsa")}
              className={`relative flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-mono uppercase tracking-wider transition-all duration-300 min-h-[44px] ${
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
              className={`relative flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-mono uppercase tracking-wider transition-all duration-300 min-h-[44px] ${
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
        <div ref={roadmapRef} className="relative">
          {/* Scroll-drawn crimson timeline rail along the left edge of the journey */}
          <div
            className="hidden sm:block absolute left-3 top-2 bottom-2 w-0.5 bg-white/10 rounded-full"
            aria-hidden="true"
          />
          <motion.div
            style={{ scaleY: roadmapLineScaleY, transformOrigin: "top" }}
            className="hidden sm:block absolute left-3 top-2 bottom-2 w-0.5 bg-gradient-to-b from-crimson-500 via-crimson-600 to-crimson-900 rounded-full shadow-[0_0_10px_rgba(229,56,59,0.5)]"
            aria-hidden="true"
          />

          <div className="sm:pl-10">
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
                      Problem solving in C++ on LeetCode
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
                    <span className="text-crimson-400 text-[10px]">on LeetCode (C++)</span>
                  </div>
                </div>
              </div>

              {/* Total Summary Banner (clean text, no raw markdown symbols) */}
              <div className="p-4 rounded-xl bg-surface-900/60 border border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-crimson-500 animate-pulse" />
                  <span className="text-slate-300">
                    Real total: <span className="text-white font-bold">{dsaSolvedReal} problems solved ({dsaLanguage})</span>
                  </span>
                </div>
                {leetcodeUrl ? (
                  <a
                    href={leetcodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View LeetCode profile of Kishan Tiwari"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-crimson-950/60 border border-crimson-700/50 text-crimson-300 hover:text-white hover:bg-crimson-900/60 transition-all font-medium min-h-[44px]"
                  >
                    <span>View LeetCode profile</span>
                    <ExternalLink size={13} />
                  </a>
                ) : (
                  <span className="text-slate-500 text-[11px]">
                    Focus: Array, Strings, Linked Lists &amp; Fundamental Algorithms
                  </span>
                )}
              </div>

              {/* Topics Grid: Rendered ONLY if real topic data is supplied */}
              {dsaTopics.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-4 pt-2">
                  {dsaTopics.map((topic) => {
                    const percentage = topic.total > 0 ? Math.round((topic.solved / topic.total) * 100) : 0;
                    const status = getDsaTopicStatus(topic.solved, topic.total);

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
                                status === "Completed"
                                  ? "bg-crimson-950/70 text-crimson-300 border-crimson-700/60"
                                  : status === "In Progress"
                                  ? "bg-amber-950/40 text-amber-300 border-amber-700/50"
                                  : "bg-surface-800 text-slate-500 border-white/5"
                              }`}
                            >
                              {status}
                            </span>
                          </div>
                        </div>
                        <ProgressBar value={topic.solved} max={topic.total} animate />
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-6 rounded-xl bg-surface-950/50 border border-crimson-950/50 text-center">
                  <p className="text-xs font-mono text-slate-400">
                    50 problems solved in C++
                  </p>
                </div>
              )}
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
              <div className="glass glow-border-crimson rounded-2xl p-6 sm:p-7 border border-crimson-700/60 shadow-glow-crimson">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-crimson-900/60 border border-crimson-500/60 text-white animate-pulse">
                      <Clock size={20} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-white text-base">
                          {cloudDevops.inProgress.title}
                        </h3>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-crimson-600/50 text-crimson-200 border border-crimson-500/50">
                          {cloudDevops.inProgress.target}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-0.5">
                        {cloudDevops.inProgress.description}
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-crimson-600/80 text-white text-xs font-mono uppercase tracking-wider font-semibold shadow-sm">
                    In Progress
                  </span>
                </div>

                {/* 9 AWS Services Grid */}
                <div className="mt-4">
                  <p className="text-xs font-mono uppercase tracking-wider text-crimson-400 mb-2">
                    Services Actively Studying (9):
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {cloudDevops.inProgress.services.map((svc) => (
                      <div
                        key={svc}
                        className="px-3.5 py-2.5 rounded-xl bg-surface-900/90 border border-crimson-900/50 hover:border-crimson-600/60 transition-all flex items-center justify-between group"
                      >
                        <span className="font-mono text-xs font-bold text-slate-100 group-hover:text-crimson-300 transition-colors">
                          {svc}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-crimson-500 group-hover:shadow-[0_0_8px_#c1121f]" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3. NEXT PHASE */}
              <div className="glass rounded-2xl p-6 sm:p-7 border border-white/5 bg-surface-950/60">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-surface-900 border border-white/10 text-slate-400">
                      <ArrowRight size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-200 text-base">
                        {cloudDevops.nextPhase.title}
                      </h3>
                      <p className="text-xs font-mono text-slate-400">
                        {cloudDevops.nextPhase.description}
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-surface-900 text-slate-400 border border-white/10 text-xs font-mono uppercase tracking-wider">
                    {cloudDevops.nextPhase.label}
                  </span>
                </div>

                <div className="space-y-2 mt-3">
                  {cloudDevops.nextPhase.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-surface-900/50 border border-white/5 flex items-center gap-2.5 text-xs text-slate-300 font-mono"
                    >
                      <span className="text-crimson-400 font-bold">»</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
