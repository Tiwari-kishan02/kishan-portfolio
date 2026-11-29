"use client";

import { useState } from "react";
import { Download, FileDown, Mail, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PROFILE } from "@/data/profile";

interface DownloadCvButtonProps {
  className?: string;
  variant?: "hero" | "nav" | "footer";
  size?: "sm" | "md" | "lg";
}

export default function DownloadCvButton({
  className = "",
  variant = "hero",
}: DownloadCvButtonProps) {
  const [showNotice, setShowNotice] = useState(false);
  const [checking, setChecking] = useState(false);

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    setChecking(true);

    try {
      const res = await fetch(PROFILE.cvPath, { method: "HEAD" });
      if (res.ok) {
        // PDF exists, trigger direct download
        const a = document.createElement("a");
        a.href = PROFILE.cvPath;
        a.download = "Kishan_Tiwari_CV.pdf";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } else {
        setShowNotice(true);
      }
    } catch {
      setShowNotice(true);
    } finally {
      setChecking(false);
    }
  };

  return (
    <>
      {variant === "nav" ? (
        <button
          onClick={handleClick}
          disabled={checking}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold border border-crimson-700/60 bg-crimson-950/40 text-crimson-300 hover:bg-crimson-600 hover:text-white hover:border-crimson-500 transition-all shadow-glow-crimson cursor-pointer ${className}`}
        >
          <Download size={13} />
          <span>{checking ? "Checking..." : "CV"}</span>
        </button>
      ) : variant === "footer" ? (
        <button
          onClick={handleClick}
          disabled={checking}
          className={`text-slate-400 hover:text-crimson-300 transition-colors py-0.5 text-left cursor-pointer ${className}`}
        >
          {checking ? "Checking CV..." : "Download CV"}
        </button>
      ) : (
        <button
          onClick={handleClick}
          disabled={checking}
          aria-label="Download CV (PDF)"
          className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-crimson-700/60 bg-surface-900/60 hover:bg-crimson-950/40 text-slate-200 hover:text-white hover:border-crimson-500 text-sm font-semibold transition-all shadow-sm cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-950 active:scale-[0.98] ${className}`}
        >
          <Download size={16} className="text-crimson-400" />
          <span>{checking ? "Checking..." : "Download CV"}</span>
          <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-crimson-950/80 border border-crimson-700/50 text-crimson-300 font-bold ml-0.5">
            PDF
          </span>
        </button>
      )}

      {/* Friendly Notice Modal if PDF is pending upload */}
      <AnimatePresence>
        {showNotice && (
          <div className="fixed inset-0 z-[700] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-md p-6 sm:p-7 rounded-2xl bg-surface-950 border border-crimson-700/60 shadow-2xl space-y-4"
            >
              <button
                onClick={() => setShowNotice(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                aria-label="Close notification"
              >
                <X size={18} />
              </button>

              <div className="w-12 h-12 rounded-xl bg-crimson-950/80 border border-crimson-600/70 text-crimson-400 flex items-center justify-center shadow-glow-crimson">
                <FileDown size={24} />
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-100 mb-1">
                  CV Document Coming Soon
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                  Kishan&apos;s latest resume PDF (<code className="text-crimson-300 text-xs">Kishan_Tiwari_CV.pdf</code>) is currently being finalized. In the meantime, you can reach out directly via email or connect on LinkedIn.
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}?subject=Resume%20Inquiry%20-%20Kishan%20Tiwari`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-crimson-600 hover:bg-crimson-500 text-white text-xs font-semibold shadow-glow-crimson transition-all"
                >
                  <Mail size={14} />
                  <span>Email Kishan</span>
                </a>
                <button
                  onClick={() => setShowNotice(false)}
                  className="px-4 py-2.5 rounded-xl border border-white/10 hover:bg-white/5 text-slate-300 text-xs font-semibold transition-all"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
