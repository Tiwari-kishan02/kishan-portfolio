import Link from "next/link";
import { Mail, ArrowUp, Code } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/Icons";
import DownloadCvButton from "@/components/ui/DownloadCvButton";
import { PROFILE } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-crimson-900/30 bg-surface-950/65 backdrop-blur-sm mt-20 relative z-10 overflow-hidden">
      {/* Subtle top crimson glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-crimson-500/50 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-crimson-600 to-crimson-900 flex items-center justify-center font-bold font-mono text-white text-xs border border-crimson-500/40">
                KT
              </div>
              <span className="font-bold text-slate-100">{PROFILE.name}</span>
            </div>
            <p className="text-xs text-slate-400 font-mono">
              {PROFILE.name} · {PROFILE.headline}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-slate-400 mb-4">
              Navigation
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                { label: "About", href: "/#about" },
                { label: "Skills", href: "/#skills" },
                { label: "Projects", href: "/#projects" },
                { label: "Journey", href: "/#learning" },
                { label: "Certifications", href: "/#certifications" },
                { label: "Experience", href: "/#experience" },
                { label: "Contact", href: "/#contact" },
              ].map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="text-slate-400 hover:text-crimson-300 transition-colors py-0.5"
                >
                  {l.label}
                </Link>
              ))}
              <DownloadCvButton variant="footer" />
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-slate-400 mb-4">
              Connect
            </h3>
            <div className="flex flex-col gap-2.5 text-xs">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kishan Tiwari on GitHub"
                className="flex items-center gap-2 text-slate-400 hover:text-crimson-300 transition-colors"
              >
                <Github size={14} className="text-crimson-400" />
                <span>GitHub (Tiwari-kishan02)</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kishan Tiwari on LinkedIn"
                className="flex items-center gap-2 text-slate-400 hover:text-crimson-300 transition-colors"
              >
                <Linkedin size={14} className="text-crimson-400" />
                <span>LinkedIn (kishan-tiwari)</span>
              </a>
              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kishan Tiwari on LeetCode"
                className="flex items-center gap-2 text-slate-400 hover:text-crimson-300 transition-colors"
              >
                <Code size={14} className="text-crimson-400" />
                <span>LeetCode (KishanOps)</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label={`Send email to ${PROFILE.email}`}
                className="flex items-center gap-2 text-slate-400 hover:text-crimson-300 transition-colors"
              >
                <Mail size={14} className="text-crimson-400" />
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 font-mono">
            © 2026 Kishan Tiwari · <span className="text-crimson-400">{PROFILE.domain}</span>
          </p>
          <a
            href="#hero"
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-crimson-400 transition-colors font-mono"
            aria-label="Scroll to top"
          >
            <ArrowUp size={13} />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
