"use client";

import { ExternalLink } from "lucide-react";
import { Github } from "@/components/ui/Icons";
import { ProjectItem, PROFILE } from "@/data/profile";

interface ProjectHeaderActionsProps {
  project: ProjectItem;
}

export default function ProjectHeaderActions({ project }: ProjectHeaderActionsProps) {
  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl.trim().length > 0);
  const resolvedGithubUrl = project.githubUrl && project.githubUrl.trim().length > 0 ? project.githubUrl : PROFILE.github;
  const githubButtonLabel = project.githubUrl && project.githubUrl.trim().length > 0 ? "View Source on GitHub" : "GitHub Profile";

  // Only display helper domain if it belongs to Kishan's domain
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
    <>
      {/* Desktop & Inline Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 my-6">
        {hasLiveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit live site for ${project.title}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-crimson-600 hover:bg-crimson-500 text-white font-semibold text-sm shadow-glow-crimson transition-all min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Visit Live Site</span>
            <ExternalLink size={15} />
          </a>
        ) : (
          <div className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-white/10 bg-surface-900/60 text-slate-400 text-sm font-mono select-none min-h-[44px]">
            <span>{project.notHostedYet ? "Live demo coming soon" : "Live demo not available"}</span>
          </div>
        )}

        <a
          href={resolvedGithubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View code on GitHub for ${project.title}`}
          className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border text-sm font-semibold transition-all min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500 ${
            !hasLiveUrl
              ? "bg-crimson-600 hover:bg-crimson-500 text-white border-crimson-500 shadow-glow-crimson"
              : "border-crimson-800/60 bg-black/40 text-slate-200 hover:border-crimson-500 hover:text-white"
          }`}
        >
          <Github size={16} />
          <span>{githubButtonLabel}</span>
        </a>

        {hasLiveUrl && displayDomain && (
          <span className="text-xs font-mono text-slate-500 ml-1">
            Hosted at <strong className="text-slate-400">{displayDomain}</strong>
          </span>
        )}
      </div>

      {/* Sticky Bottom Action Bar on Mobile Screens (STAGE C) */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 p-3 bg-surface-950/95 border-t border-crimson-900/70 backdrop-blur-md z-40 flex items-center gap-2 shadow-2xl">
        {hasLiveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit live site for ${project.title}`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-crimson-600 active:bg-crimson-500 text-white font-semibold text-xs shadow-glow-crimson min-h-[44px]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Live Demo</span>
            <ExternalLink size={13} />
          </a>
        ) : (
          <div className="flex-1 inline-flex items-center justify-center px-3 py-2.5 rounded-xl border border-white/10 bg-surface-900 text-slate-400 text-xs font-mono min-h-[44px]">
            <span>{project.notHostedYet ? "Demo Soon" : "No Demo"}</span>
          </div>
        )}

        <a
          href={resolvedGithubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View GitHub for ${project.title}`}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold min-h-[44px] ${
            !hasLiveUrl
              ? "bg-crimson-600 text-white shadow-glow-crimson"
              : "border border-white/10 bg-surface-900 text-slate-200 active:bg-white/10"
          }`}
        >
          <Github size={14} />
          <span>GitHub</span>
        </a>
      </div>
    </>
  );
}
