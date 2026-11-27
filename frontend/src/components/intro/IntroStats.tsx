"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";

interface StatItem {
  label: string;
  target: number;
  suffix?: string;
}

const STATS_DATA: StatItem[] = [
  { label: "Projects", target: PROFILE.projects.length },
  { label: "Skills", target: PROFILE.skills.length },
  { label: "Certifications", target: PROFILE.certifications.length },
  { label: "LeetCode Solved", target: PROFILE.stats.dsaSolvedCount },
  { label: "Graduating", target: Number(PROFILE.stats.graduatingYear) },
];

function CountUpCard({ item, index }: { item: StatItem; index: number }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const duration = 1400; // ms
    let frameId = 0;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Ease out quad
      const current = Math.floor(progress * (2 - progress) * item.target);
      setVal(current);
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setVal(item.target);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [item.target]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative p-4 rounded-xl bg-black/60 border border-crimson-900/60 shadow-glow-crimson backdrop-blur-md flex flex-col items-center justify-center min-w-[130px] sm:min-w-[150px] overflow-hidden group"
    >
      {/* Gothic Corner Accents */}
      <div className="absolute top-1 left-1 w-2 h-2 border-t border-l border-crimson-500/80" />
      <div className="absolute top-1 right-1 w-2 h-2 border-t border-r border-crimson-500/80" />
      <div className="absolute bottom-1 left-1 w-2 h-2 border-b border-l border-crimson-500/80" />
      <div className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-crimson-500/80" />

      {/* Number */}
      <span className="text-2xl sm:text-3xl font-bold font-mono text-white tracking-tight drop-shadow-[0_0_12px_rgba(229,56,59,0.7)]">
        {val}
        {item.suffix}
      </span>

      {/* Label */}
      <span className="text-[11px] sm:text-xs font-mono text-slate-400 mt-1 uppercase tracking-wider text-center">
        {item.label}
      </span>
    </motion.div>
  );
}

export default function IntroStats({ active }: { active: boolean }) {
  if (!active) return null;

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center z-25 pointer-events-none px-6">
      <div className="max-w-4xl w-full text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="text-xs font-mono uppercase tracking-[0.3em] text-crimson-400 mb-6"
        >
          Telemetry &amp; Milestone Metrics
        </motion.p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {STATS_DATA.map((item, idx) => (
            <CountUpCard key={item.label} item={item} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}
