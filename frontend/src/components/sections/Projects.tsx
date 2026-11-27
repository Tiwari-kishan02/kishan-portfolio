"use client";

import { useState, useRef, MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { PROFILE, ProjectItem } from "@/data/profile";
import { ExternalLink, ArrowRight, Shield, Sparkles, AlertCircle, Clock } from "lucide-react";
import { Github } from "@/components/ui/Icons";

const FILTERS = ["All", "Web", "Security", "AI", "AI / Game"] as const;
type Filter = typeof FILTERS[number];

function TiltProjectCard({ project, index, isCompact = false }: { project: ProjectItem; index: number; isCompact?: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rX = ((y - centerY) / centerY) * -7;
    const rY = ((x - centerX) / centerX) * 7;

    setRotateX(rX);
    setRotateY(rY);
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.15,
    });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlare((g) => ({ ...g, opacity: 0 }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="perspective-1000 h-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transformStyle: "preserve-3d",
          transition: "transform 0.15s ease-out",
        }}
        className={`relative h-full flex flex-col justify-between rounded-2xl ${
          isCompact ? "p-5" : "p-6 sm:p-7"
        } bg-[#0a0a0c] border border-crimson-950/40 hover:border-crimson-600/70 transition-colors duration-300 shadow-lg hover:shadow-glow-crimson group overflow-hidden`}
      >
        {/* Subtle crimson radial glare following cursor */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(229,56,59, ${glare.opacity}), transparent 60%)`,
          }}
        />

        <div>
          {/* Header Badges */}
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="text-xs px-2.5 py-0.5 rounded-full font-mono uppercase tracking-wider bg-black/60 text-crimson-400 border border-crimson-900/50">
              {project.category}
            </span>

            <div className="flex items-center gap-1.5 flex-wrap">
              {project.notHostedYet ? (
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
            {project.badge && !project.notHostedYet && (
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

          {/* Tech Stack Chips */}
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

        {/* Action Row */}
        <div className="pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-3 mt-auto">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-crimson-400 transition-colors"
          >
            <span>View Details</span>
            <ArrowRight size={13} />
          </Link>

          <div className="flex items-center gap-2">
            {project.notHostedYet ? (
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono text-slate-400 italic">
                  Live demo coming soon
                </span>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-crimson-800/60 bg-black/50 hover:bg-crimson-950/30 text-slate-200 hover:border-crimson-500 transition-all"
                >
                  <Github size={13} />
                  <span>View source on GitHub</span>
                </a>
              </div>
            ) : (
              <>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="View Source on GitHub"
                    aria-label={`GitHub repository for ${project.title}`}
                    className="p-2 rounded-lg bg-black/50 border border-white/10 text-slate-400 hover:text-white hover:border-crimson-600/50 transition-colors"
                  >
                    <Github size={14} />
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit live site for ${project.title}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-lg bg-crimson-600/90 hover:bg-crimson-500 text-white transition-all shadow-glow-crimson"
                  >
                    <ExternalLink size={12} />
                    <span>Visit live site</span>
                  </a>
                )}
              </>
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
            Full-stack web applications, machine-learning security classifiers, educational systems, and AI search games.
          </p>
        </AnimatedSection>

        {/* Filter Bar */}
        <AnimatedSection delay={0.1} className="flex flex-wrap justify-center gap-2 mb-12">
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
                className={`relative px-5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 border ${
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
              className="space-y-12"
            >
              {/* Featured 3 Big Cards */}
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

              {/* More Projects (2 Cards) */}
              <div>
                <div className="flex items-center gap-2 mb-6 pt-4 border-t border-white/5">
                  <span className="w-2 h-2 rounded-full bg-crimson-700" />
                  <h3 className="text-sm font-mono uppercase tracking-widest text-slate-300">
                    More Projects
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {moreProjects.map((project, idx) => (
                    <TiltProjectCard key={project.slug} project={project} index={idx + 3} isCompact={true} />
                  ))}
                </div>
              </div>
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
            className="inline-flex items-center gap-2 text-sm text-crimson-400 hover:text-crimson-300 font-medium transition-colors"
          >
            <span>Browse all project architecture breakdowns</span>
            <ArrowRight size={14} />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
