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

const statusWidths: Record<string, string> = {
  Proficient: "90%",
  Intermediate: "65%",
  Basic: "40%",
  Learning: "30%",
};

export default function SkillCard({ skill, index = 0 }: SkillCardProps) {
  // Find matching profile skill note if available
  const profileItem = PROFILE.skills.find((s) => s.name === skill.name);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      whileHover={{ scale: 1.02, y: -3 }}
      className="glass glow-border-crimson rounded-xl p-5 flex flex-col justify-between gap-3 cursor-default transition-all duration-300 relative overflow-hidden group min-h-[140px]"
    >
      {/* Subtle hover gradient reflection */}
      <div className="absolute inset-0 bg-gradient-to-br from-crimson-600/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

      <div>
        {/* Icon + category */}
        <div className="flex items-center justify-between relative z-10 mb-2">
          <div className="flex items-center gap-2 text-crimson-400">
            {categoryIcons[skill.category] ?? <Code size={16} />}
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">{skill.category}</span>
          </div>
          <Badge status={skill.status as "Proficient" | "Intermediate" | "Basic" | "Learning"} />
        </div>

        {/* Skill name */}
        <p className="text-base font-semibold text-slate-100 leading-snug relative z-10 tracking-tight">
          {skill.name}
        </p>

        {profileItem?.notes && (
          <p className="text-xs text-slate-400 font-mono mt-1 relative z-10">
            {profileItem.notes}
          </p>
        )}
      </div>

      {/* Proficiency indicator bar */}
      <div className="h-1 rounded-full bg-white/5 overflow-hidden mt-2 relative z-10">
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: statusWidths[skill.status] || "50%" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 + index * 0.03, ease: "easeOut" }}
          style={{
            background:
              skill.status === "Proficient"
                ? "linear-gradient(90deg, #ba181b, #e5383b)"
                : skill.status === "Intermediate"
                ? "linear-gradient(90deg, #a4161a, #ba181b)"
                : skill.status === "Basic"
                ? "linear-gradient(90deg, #660708, #a4161a)"
                : "linear-gradient(90deg, #3d0005, #660708)",
            boxShadow: "0 0 10px rgba(229, 56, 59, 0.4)",
          }}
        />
      </div>
    </motion.div>
  );
}
