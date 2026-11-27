"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  color?: string;
  animate?: boolean;
}

export default function ProgressBar({ value, max = 100, label, color = "#06a5e9", animate = true }: ProgressBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const pct = Math.min(100, Math.round((value / max) * 100));

  return (
    <div ref={ref} className="w-full">
      {label && (
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs text-slate-400">{label}</span>
          <span className="text-xs text-slate-500 font-mono">{value}/{max}</span>
        </div>
      )}
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}aa)` }}
          initial={{ width: 0 }}
          animate={animate && inView ? { width: `${pct}%` } : { width: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        />
      </div>
    </div>
  );
}
