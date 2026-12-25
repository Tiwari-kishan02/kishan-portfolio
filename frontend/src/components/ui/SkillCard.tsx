"use client";

import { useEffect, useRef, useState, MouseEvent } from "react";
import { motion } from "framer-motion";
import Badge from "./Badge";
import { type Skill } from "@/types";
import { Code, Globe, Sparkles, Cloud, BookOpen, Terminal as TerminalIcon } from "lucide-react";
import { PROFILE } from "@/data/profile";

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

const categoryIcons: Record<string, React.ReactNode> = {
  "Languages": <Code size={16} />,
  "Full-Stack Web": <Globe size={16} />,
  "AI / ML": <Sparkles size={16} />,
  "Cloud & Tools": <Cloud size={16} />,
  "Fundamentals": <BookOpen size={16} />,
  "Programming": <Code size={16} />,
  "Database": <Code size={16} />,
  "Web": <Globe size={16} />,
  "Tools and OS": <TerminalIcon size={16} />,
};

interface SkillCardProps {
  skill: Skill;
  index?: number;
}

export default function SkillCard({ skill, index = 0 }: SkillCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isTouch, setIsTouch] = useState(false);
  const [reduced, setReduced] = useState(false);

  const profileItem = PROFILE.skills.find((s) => s.name === skill.name);

  useEffect(() => {
    setIsTouch(window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window);
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (isTouch || reduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 10, y: px * 10 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.045, 0.45), ease: EASE_EDITORIAL }}
      style={{ perspective: "800px" }}
      className="h-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform:
            isTouch || reduced
              ? "none"
              : `rotateX(${tilt.x.toFixed(2)}deg) rotateY(${tilt.y.toFixed(2)}deg) translateZ(0)`,
          transition:
            tilt.x === 0 && tilt.y === 0
              ? "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease"
              : "transform 0.08s ease-out, border-color 0.25s ease",
        }}
        className="h-full glass glow-border-crimson rounded-xl p-5 flex flex-col justify-between gap-3 cursor-default relative overflow-hidden group min-h-[120px] will-change-transform"
      >
        {/* Subtle hover glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-crimson-600/8 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

        <div>
          {/* Icon + category + badge */}
          <div className="flex items-center justify-between relative z-10 mb-2.5 gap-2">
            <div className="flex items-center gap-2 text-crimson-400 min-w-0">
              {categoryIcons[skill.category] ?? <Code size={16} />}
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider truncate">
                {skill.category}
              </span>
            </div>
            {skill.status === "Learning" && <Badge status="Learning" />}
          </div>

          {/* Skill name */}
          <p className="text-base font-semibold text-[#f5f5f7] leading-snug relative z-10 tracking-tight">
            {skill.name}
          </p>

          {profileItem?.notes && (
            <p className="text-xs text-slate-400 font-mono mt-1.5 relative z-10">
              {profileItem.notes}
            </p>
          )}
        </div>

        <div className="w-full h-px bg-white/5 relative z-10 group-hover:bg-crimson-700/60 transition-colors" />
      </div>
    </motion.div>
  );
}
