"use client";

import { useState, useRef, MouseEvent, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { PROFILE, ProjectItem } from "@/data/profile";
import { ExternalLink, ArrowRight } from "lucide-react";
import { Github } from "@/components/ui/Icons";

const FILTERS = ["All", "AI", "Security", "Games"] as const;
type Filter = typeof FILTERS[number];

function TiltProjectCard({ project, index, isCompact = false }: { project: ProjectItem; index: number; isCompact?: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsTouchDevice(window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window);
    }
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rX = ((y - centerY) / centerY) * -6;
    const rY = ((x - centerX) / centerX) * 6;

    setRotateX(rX);
    setRotateY(rY);
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.14,
    });
  };

  const handleMouseLeave = () => {
    if (isTouchDevice) return;
    setRotateX(0);
    setRotateY(0);
    setGlare((g) => ({ ...g, opacity: 0 }));
  };

  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl.trim().length > 0);
  const resolvedGithubUrl = project.githubUrl && project.githubUrl.trim().length > 0 ? project.githubUrl : PROFILE.github;
  const githubButtonLabel = project.githubUrl && project.githubUrl.trim().length > 0 ? "GitHub" : "GitHub Profile";

  // Only display helper domain if it is Kishan's own domain (e.g. kishantech.me)
  let displayDomain = "";
  if (hasLiveUrl && project.liveUrl) {
    try {
      const parsed = new URL(project.liveUrl);
      if (parsed.hostname.endsWith("kishantech.me")) {
        displayDomain = parsed.hostname;
      }
    } catch {
      displayDomain = "";
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="perspective-1000 h-full flex flex-col"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: isTouchDevice ? "none" : `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transformStyle: isTouchDevice ? "flat" : "preserve-3d",
          transition: "transform 0.15s ease-out",
        }}
        className={`relative h-full flex flex-col justify-between rounded-2xl ${
          isCompact ? "p-5" : "p-6 sm:p-7"
        } bg-[#0a0a0c] border border-crimson-950/40 hover:border-crimson-600/70 transition-colors duration-300 shadow-lg hover:shadow-glow-crimson group overflow-hidden`}
      >
        {/* Cursor glare (desktop only) */}
        {!isTouchDevice && (
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(229,56,59, ${glare.opacity}), transparent 60%)`,
            }}
          />
        )}

        <div>
          {/* Header Badges */}
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="text-xs px-2.5 py-0.5 rounded-full font-mono uppercase tracking-wider bg-black/60 text-crimson-400 border border-crimson-900/50">
              {project.category}
            </span>

            <div className="flex items-center gap-1.5 flex-wrap">
              {project.isTeamProject ? (
                <span className="text-[11px] px-2.5 py-0.5 rounded-full border font-mono bg-surface-900 text-slate-300 border-white/10">
                  Team project
                </span>
              ) : project.notHostedYet ? (
                <span className="text-[11px] px-2.5 py-0.5 rounded-full border font-mono bg-surface-900 text-amber-300 border-amber-600/50">
                  Not hosted yet
                </span>
              ) : project.status === "In progress" ? (
                <span className="text-[11px] px-2.5 py-0.5 rounded-full border font-mono text-amber-400 border-amber-500/30 bg-amber-950/30">
                  In Progress
                </span>
              ) : (
                <span className="text-[11px] px-2.5 py-0.5 rounded-full border font-mono text-crimson-300 border-crimson-800/40 bg-crimson-950/30">
                  {project.status}
                </span>
              )}
            </div>
          </div>

          {/* Project Title */}
          <h3 className="text-white font-bold text-xl sm:text-2xl mb-2 group-hover:text-crimson-400 transition-colors tracking-tight flex items-center justify-between">
            <span>{project.title}</span>
            {project.badge && !project.notHostedYet && !project.isTeamProject && (
              <span className="text-[10px] uppercase tracking-widest font-mono text-crimson-300 px-2 py-0.5 rounded border border-crimson-800/40 bg-crimson-950/40">
                {project.badge}
              </span>
            )}
          </h3>

          {/* Tagline */}
          <p className="text-slate-300 text-sm font-medium leading-relaxed mb-4">
            {project.tagline}
          </p>

          {/* Key Bullet Points */}
          {project.features && project.features.length > 0 && (
            <ul className="space-y-2 mb-5">
              {project.features.slice(0, 2).map((feat, fIdx) => (
                <li key={fIdx} className="flex items-start gap-2 text-xs text-slate-400 leading-relaxed">
                  <span className="text-crimson-500 font-bold mt-0.5 shrink-0">›</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-[11px] px-2.5 py-0.5 rounded-md bg-black/70 text-slate-300 border border-white/5 font-mono"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* STAGE C: Full-Width Action Bar */}
        <div className="pt-4 border-t border-white/5 space-y-3 mt-auto">
          {/* Main Action Buttons: side by side on desktop, stacked full-width on mobile */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            {hasLiveUrl ? (
              <>
                {/* Primary: Live Demo */}
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open live demo of ${project.title}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-crimson-600 hover:bg-crimson-500 text-white font-semibold text-xs transition-all shadow-glow-crimson min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500 active:scale-[0.98]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Live Demo</span>
                  <ExternalLink size={13} />
                </a>

                {/* Secondary: GitHub */}
                <a
                  href={resolvedGithubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View GitHub for ${project.title}`}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-white/10 hover:border-crimson-700/60 bg-surface-900 hover:bg-crimson-950/30 text-slate-300 hover:text-white text-xs font-semibold transition-all min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500 active:scale-[0.98]"
                >
                  <Github size={14} />
                  <span>{githubButtonLabel}</span>
                </a>
              </>
            ) : (
              <>
                {/* No live demo: GitHub is Primary, Live Demo is disabled-style pill */}
                <a
                  href={resolvedGithubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View GitHub for ${project.title}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-crimson-600 hover:bg-crimson-500 text-white font-semibold text-xs transition-all shadow-glow-crimson min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500 active:scale-[0.98]"
                >
                  <Github size={14} />
                  <span>{githubButtonLabel}</span>
                </a>

                <div
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-white/5 bg-surface-950/80 text-slate-500 text-xs font-mono select-none min-h-[44px]"
                >
                  <span>{project.notHostedYet ? "Demo coming soon" : "Live demo not available"}</span>
                </div>
              </>
            )}
          </div>

          {/* Bottom helper row: View Details text link + domain helper text */}
          <div className="flex items-center justify-between text-xs pt-1">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1 text-slate-400 hover:text-crimson-400 transition-colors py-1 group/link focus-visible:outline-none focus-visible:underline"
            >
              <span>View Details</span>
              <ArrowRight size={12} className="transition-transform group-hover/link:translate-x-0.5" />
            </Link>

            {hasLiveUrl && displayDomain && (
              <span className="text-[11px] font-mono text-slate-500 truncate max-w-[150px]">
                {displayDomain}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const featuredProjects = PROFILE.projects.filter((p) => p.isFeatured);
  const moreProjects = PROFILE.projects.filter((p) => !p.isFeatured);

  const filteredProjects =
    activeFilter === "All"
      ? PROFILE.projects
      : PROFILE.projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-crimson-500 mb-2 inline-block">
            Production &amp; Applied Engineering
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight mb-3">
            Projects Portfolio
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-crimson-600 to-crimson-400 mb-4 shadow-glow-crimson" />
          <p className="text-slate-400 text-sm max-w-lg mx-auto leading-relaxed">
            Full-stack web applications, machine-learning security classifiers, AI assistants, and AI search games.
          </p>
        </AnimatedSection>

        {/* Filter Bar with Horizontal Scrolling on Mobile */}
        <AnimatedSection delay={0.1} className="mb-12">
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none px-2 -mx-2">
            {FILTERS.map((cat) => {
              const count =
                cat === "All"
                  ? PROFILE.projects.length
                  : PROFILE.projects.filter((p) => p.category === cat).length;
              const isActive = activeFilter === cat;

              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`relative shrink-0 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 border min-h-[44px] ${
                    isActive
                      ? "bg-crimson-600 text-white border-crimson-500 shadow-glow-crimson"
                      : "bg-black/50 text-slate-400 border-white/5 hover:text-white hover:border-crimson-900/50"
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`ml-2 text-xs font-mono ${isActive ? "text-red-200" : "text-slate-600"}`}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </AnimatedSection>

        {/* Grid Rendering */}
        <AnimatePresence mode="wait">
          {activeFilter === "All" ? (
            <motion.div
              key="all-projects-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              {/* Featured 3 Projects */}
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-2 h-2 rounded-full bg-crimson-500" />
                  <h3 className="text-sm font-mono uppercase tracking-widest text-slate-300">
                    Featured Projects
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredProjects.map((project, idx) => (
                    <TiltProjectCard key={project.slug} project={project} index={idx} />
                  ))}
                </div>
              </div>

              {/* Additional existing projects */}
              {moreProjects.length > 0 && (
                <div className="pt-4">
                  <div className="flex items-center gap-2 mb-6">
                    <span className="w-2 h-2 rounded-full bg-crimson-800" />
                    <h3 className="text-sm font-mono uppercase tracking-widest text-slate-400">
                      Additional Projects
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    {moreProjects.map((project, idx) => (
                      <TiltProjectCard
                        key={project.slug}
                        project={project}
                        index={idx + featuredProjects.length}
                        isCompact={true}
                      />
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredProjects.map((project, idx) => (
                <TiltProjectCard key={project.slug} project={project} index={idx} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Link */}
        <AnimatedSection delay={0.3} className="text-center mt-14">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-crimson-400 hover:text-crimson-300 font-medium transition-colors min-h-[44px] py-2"
          >
            <span>Browse all project architecture breakdowns</span>
            <ArrowRight size={14} />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
