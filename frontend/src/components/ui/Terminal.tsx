"use client";

import { useState, useEffect, useRef, KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Terminal as TermIcon, Minus, Maximize2 } from "lucide-react";
import { PROFILE } from "@/data/profile";

const PROMPT = "kishan@kishantech:~$";

type Line = { type: "input" | "output" | "error"; text: string };

const COMMANDS: Record<string, () => string[]> = {
  help: () => [
    "Available commands:",
    "  about        — Full developer bio and university background",
    "  skills       — Technical proficiencies & categories",
    `  projects     — List all ${PROFILE.projects.length} portfolio projects & live links`,
    "  pipeguard    — Deep dive: PipeGuard CI/CD security scanner",
    "  aegis        — Deep dive: Aegis women-safety app",
    "  safetynet    — Deep dive: SafetyNet+ ML cybersecurity app",
    "  chitti       — Deep dive: Chitti AI security assistant",
    "  wumpus       — Deep dive: Wumpus World & Sokoban AI Game",
    "  learning     — DSA in C++ & AWS cloud learning journey",
    "  certs        — AWS & AI certifications",
    "  experience   — Professional experience at MIST IT Services",
    "  contact      — Email, LinkedIn, GitHub, LeetCode, domain",
    "  clear        — Clear the terminal buffer",
    "  help         — Display this manual",
  ],
  about: () => [
    "┌─────────────────────────────────────────────────────────────┐",
    `│  Name:       ${PROFILE.name.padEnd(46)} │`,
    `│  Role:       ${PROFILE.headline.padEnd(46)} │`,
    `│  Subline:    ${PROFILE.subline.padEnd(46)} │`,
    `│  Degree:     B.Sc. Information Technology                  │`,
    `│  College:    Rajiv Gandhi College, Vashi (Univ of Mumbai)  │`,
    `│  Timeline:   Graduating June 2027                          │`,
    `│  Location:   ${PROFILE.location.padEnd(46)} │`,
    "└─────────────────────────────────────────────────────────────┘",
  ],
  skills: () => [
    "Skills & Technologies (from profile):",
    ...PROFILE.skills.map(
      (s) => `  • ${s.name.padEnd(26)} (${s.category})${s.status === "Learning" ? " [Learning]" : ""}`
    ),
  ],
  projects: () => [
    "Projects:",
    ...PROFILE.projects.map(
      (p) => `  • ${p.title.padEnd(28)} [${p.status}] -> ${p.liveUrl || "(Live demo not available / GitHub)"}`
    ),
    "",
    "Tip: Type 'pipeguard', 'aegis', 'safetynet', 'chitti' or 'wumpus' for detailed specs.",
  ],
  pipeguard: () => [
    "Project: PipeGuard (GitHub CI/CD Security Scanner)",
    "─────────────────────────────────────────────────────────",
    "• Analyses GitHub repositories for exposed secrets, vulnerable dependencies and insecure Docker/CI configs.",
    "• Includes scan history, webhook support and reviewable auto-fix Pull Requests.",
    "• Tech: Python, FastAPI, PostgreSQL, GitHub API, HTMX",
    "• Live: https://pipeguard.kishantech.me",
  ],
  aegis: () => [
    "Project: Aegis (Full-Stack Women Safety Web Application)",
    "─────────────────────────────────────────────────────────",
    "• Built a safety web app with email login and one-tap access to Cab, Police and Ambulance.",
    "• Shares the user's live location with the nearest police station when an emergency is triggered.",
    "• Tags: Email Login, Live Location",
    "• Live: https://aegis.kishantech.me",
  ],
  safetynet: () => [
    "Project: SafetyNet+ (AI-Based Digital Safety Platform)",
    "─────────────────────────────────────────────────────────",
    "• Flask platform to check suspicious phone numbers/accounts and analyse SMS/OTP and phishing emails.",
    "• Integrated Scikit-learn text-classification models for spam and fraud detection.",
    "• Tech: Python, Flask, Scikit-learn, HTML, CSS, JavaScript",
    "• Live: https://safety.kishantech.me",
  ],
  chitti: () => [
    "Project: Chitti (AI Security Assistant — In Progress)",
    "─────────────────────────────────────────────────────────",
    "• Developing a phishing-URL detection service exposing an ML model through FastAPI.",
    "• Next phase: Docker containerisation and automated CI/CD deployment on AWS.",
    "• Tech: Python, FastAPI, Machine Learning, Docker, CI/CD, AWS",
    "• Live: https://chitti.kishantech.me",
  ],
  wumpus: () => [
    "Project: Wumpus World & Sokoban AI Game",
    "─────────────────────────────────────────────────────────",
    "• AI game combining Sokoban puzzles and Wumpus World deduction.",
    "• Indian mythology theme with search and logic reasoning.",
    "• Tech: Python, Flask, HTML, CSS, JavaScript, Git & GitHub",
    "• GitHub: https://github.com/Tiwari-kishan02/Safety-Navigation-AI",
    "• Status: Not hosted yet (Live demo coming soon)",
  ],
  game: () => [
    "Project: Wumpus World & Sokoban AI Game",
    "─────────────────────────────────────────────────────────",
    "• AI game combining Sokoban puzzles and Wumpus World deduction.",
    "• Indian mythology theme with search and logic reasoning.",
    "• Tech: Python, Flask, HTML, CSS, JavaScript, Git & GitHub",
    "• GitHub: https://github.com/Tiwari-kishan02/Safety-Navigation-AI",
    "• Status: Not hosted yet (Live demo coming soon)",
  ],
  learning: () => [
    `Learning Journey (DSA in ${PROFILE.learningJourney.dsaLanguage}):`,
    `  Total Solved: ${PROFILE.learningJourney.dsaSolvedReal} LeetCode problems solved (${PROFILE.learningJourney.dsaLanguage})`,
    ...(PROFILE.learningJourney.dsaTopics && PROFILE.learningJourney.dsaTopics.length > 0
      ? PROFILE.learningJourney.dsaTopics.map((t) => `  • ${t.name.padEnd(22)} [${t.status.padEnd(11)}] ${t.solved}/${t.total}`)
      : ["  • Core practice: Arrays, Strings, Linked Lists, Trees, Graphs, Sorting & Searching"]),
    "",
    "Cloud & DevOps Roadmap:",
    `  Done/Using:  ${PROFILE.learningJourney.cloudDevops.doneUsing.items.join(" · ")}`,
    `  In Progress: ${PROFILE.learningJourney.cloudDevops.inProgress.services.join(" · ")} (CLF-C02 Target: ${PROFILE.learningJourney.cloudDevops.inProgress.target})`,
    `  Next Phase:  ${PROFILE.learningJourney.cloudDevops.nextPhase.items.join(" · ")}`,
  ],
  certs: () => [
    "Certifications:",
    ...PROFILE.certifications.map(
      (c) => `  ✦ ${c.title} — ${c.issuer} (${c.dateOrStatus})`
    ),
  ],
  experience: () => [
    "Experience:",
    ...PROFILE.experience.map(
      (e) => `  • ${e.role} @ ${e.company} (${e.period}, ${e.location})\n    - ${e.description.join("\n    - ")}`
    ),
  ],
  contact: () => [
    `Email:    ${PROFILE.email}`,
    `GitHub:   ${PROFILE.github}`,
    `LinkedIn: ${PROFILE.linkedin}`,
    `LeetCode: ${PROFILE.leetcode}`,
    `Domain:   https://${PROFILE.domain}`,
  ],
};

export default function Terminal() {
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>([
    { type: "output", text: "Kishan Tiwari Portfolio Terminal v2.0 (Aspiring Full-Stack Software Engineer)" },
    { type: "output", text: "Type 'help' to view available commands, or 'projects' to browse." },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKey = (e: globalThis.KeyboardEvent) => {
      if ((e.ctrlKey && e.key === "`") || e.key === "~" || (e.key === "`" && !e.shiftKey && !e.ctrlKey && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement))) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 80);
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [open, lines]);

  const runCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev]);
    setHistIdx(-1);

    const newLines: Line[] = [{ type: "input", text: trimmed }];

    if (trimmed.toLowerCase() === "clear") {
      setLines([]);
      setInput("");
      return;
    }

    const handler = COMMANDS[trimmed.toLowerCase()];
    if (handler) {
      const output = handler();
      output.forEach((t) => newLines.push({ type: "output", text: t }));
    } else {
      newLines.push({
        type: "error",
        text: `Command not recognized: '${trimmed}'. Type 'help' for options.`,
      });
    }

    setLines((prev) => [...prev, ...newLines]);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      runCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx > 0) {
        const nextIdx = histIdx - 1;
        setHistIdx(nextIdx);
        setInput(history[nextIdx]);
      } else {
        setHistIdx(-1);
        setInput("");
      }
    }
  };

  return (
    <>
      {/* Floating launcher button with mutually exclusive responsive tips */}
      <div className="fixed bottom-6 right-6 z-[400] flex items-center gap-2 group">
        {/* Desktop tip: visible only on desktop (md+) */}
        <span
          className="hidden md:inline-flex items-center px-3 py-1.5 rounded-lg bg-surface-950/95 border border-crimson-900/50 text-[11px] font-mono text-slate-400 shadow-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none select-none"
        >
          Press ~ to toggle terminal
        </span>

        {/* Touch device tip: visible only on touch devices / small screens (<md) */}
        <span
          className="inline-flex md:hidden items-center px-2.5 py-1 rounded-lg bg-surface-950/95 border border-crimson-900/50 text-[10px] font-mono text-slate-400 shadow-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none select-none"
        >
          Tap the terminal button to open
        </span>

        <button
          onClick={() => setOpen(true)}
          aria-label="Open Interactive Terminal"
          className="relative w-12 h-12 rounded-xl bg-surface-950 border border-crimson-600/70 text-crimson-400 flex items-center justify-center shadow-glow-crimson hover:scale-105 hover:bg-crimson-950/40 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500"
        >
          <TermIcon size={20} className="group-hover:text-white transition-colors" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-crimson-500 animate-pulse" />
        </button>
      </div>

      {/* Terminal Modal */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[600] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-3xl h-[560px] rounded-2xl bg-surface-950 border border-crimson-700/60 shadow-2xl flex flex-col overflow-hidden relative"
            >
              {/* Terminal Title Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-surface-900 border-b border-crimson-900/40 select-none">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-crimson-600 cursor-pointer" onClick={() => setOpen(false)} />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80 cursor-pointer" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80 cursor-pointer" />
                  <span className="ml-3 text-xs font-mono text-slate-400">
                    kishan@kishantech: ~ (bash)
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-500">
                  <button
                    onClick={() => setOpen(false)}
                    className="p-1 rounded hover:bg-white/5 hover:text-slate-200 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Terminal Body */}
              <div
                className="flex-1 p-4 font-mono text-xs overflow-y-auto space-y-1.5 scrollbar-thin text-slate-300 select-text"
                onClick={() => inputRef.current?.focus()}
              >
                {lines.map((l, i) => (
                  <div key={i} className="leading-relaxed whitespace-pre-wrap">
                    {l.type === "input" ? (
                      <div className="flex gap-2 text-crimson-400 font-semibold">
                        <span className="text-slate-500">{PROMPT}</span>
                        <span>{l.text}</span>
                      </div>
                    ) : l.type === "error" ? (
                      <div className="text-crimson-400 font-medium pl-2">{l.text}</div>
                    ) : (
                      <div className="text-slate-300 font-light pl-2">{l.text}</div>
                    )}
                  </div>
                ))}

                {/* Active prompt row */}
                <div className="flex items-center gap-2 pt-1">
                  <span className="text-slate-500">{PROMPT}</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="flex-1 bg-transparent text-white outline-none font-mono text-xs caret-crimson-500"
                    autoFocus
                    spellCheck={false}
                  />
                </div>
                <div ref={bottomRef} />
              </div>

              {/* Status bar */}
              <div className="px-4 py-1.5 bg-surface-900/60 border-t border-white/5 text-[10px] font-mono text-slate-500 flex justify-between items-center">
                <span>Tab/Enter: execute · Esc: close</span>
                <span className="text-crimson-400">STATUS: ONLINE</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
