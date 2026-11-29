"use client";

import { motion } from "framer-motion";
import Badge from "./Badge";
import { type Skill } from "@/types";
import { Code, Globe, Sparkles, Cloud, BookOpen, Terminal as TerminalIcon } from "lucide-react";
import { PROFILE } from "@/data/profile";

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
  // Find matching profile skill note if available
  const profileItem = PROFILE.skills.find((s) => s.name === skill.name);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.03 }}
      whileHover={{ scale: 1.02, y: -2 }}
      className="glass glow-border-crimson rounded-xl p-5 flex flex-col justify-between gap-3 cursor-default transition-all duration-300 relative overflow-hidden group min-h-[120px]"
    >
      {/* Subtle hover gradient reflection */}
      <div className="absolute inset-0 bg-gradient-to-br from-crimson-600/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

      <div>
        {/* Icon + category + badge */}
        <div className="flex items-center justify-between relative z-10 mb-2.5">
          <div className="flex items-center gap-2 text-crimson-400">
            {categoryIcons[skill.category] ?? <Code size={16} />}
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">{skill.category}</span>
          </div>
          {skill.status === "Learning" && <Badge status="Learning" />}
        </div>

        {/* Skill name */}
        <p className="text-base font-semibold text-slate-100 leading-snug relative z-10 tracking-tight">
          {skill.name}
        </p>

        {profileItem?.notes && (
          <p className="text-xs text-slate-400 font-mono mt-1.5 relative z-10">
            {profileItem.notes}
          </p>
        )}
      </div>

      <div className="w-full h-px bg-white/5 relative z-10 group-hover:bg-crimson-800/40 transition-colors" />
    </motion.div>
  );
}
