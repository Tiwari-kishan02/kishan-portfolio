"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface GateDoorsProps {
  active: boolean;
  reducedMotion?: boolean;
  onOpenComplete?: () => void;
}

export default function GateDoors({ active, reducedMotion, onOpenComplete }: GateDoorsProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!active) return;
    // Automatically trigger doors swinging open shortly after scene mounts
    const openTimer = setTimeout(() => {
      setIsOpen(true);
    }, 450);

    // Call onOpenComplete when zoom and door swing finishes
    const finishTimer = setTimeout(() => {
      onOpenComplete?.();
    }, 3200);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(finishTimer);
    };
  }, [active, onOpenComplete]);

  if (!active) return null;

  return (
    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden flex items-center justify-center">
      {/* 3D Gate Stage */}
      <motion.div
        className="gate-perspective relative w-full h-full flex items-center justify-center"
        initial={{ scale: 1 }}
        animate={{ scale: isOpen ? 1.45 : 1 }}
        transition={{ duration: 2.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Center Light Beam Pouring Through */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scaleX: 0.1 }}
              animate={{ opacity: 1, scaleX: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.8, delay: 0.2 }}
              className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center"
              style={{
                background:
                  "radial-gradient(ellipse 40% 100% at 50% 50%, rgba(255,255,255,0.85) 0%, rgba(229,56,59,0.7) 40%, rgba(120,0,0,0.3) 75%, transparent 100%)",
              }}
            />
          )}
        </AnimatePresence>

        {/* Gate Container (Left & Right Door) */}
        <div className="flex w-full h-[90vh] max-w-5xl mx-auto relative z-20">
          {/* Left Iron Door */}
          <div className="relative flex-1 h-full overflow-hidden gate-perspective">
            <motion.div
              className="absolute inset-0 gate-door-left bg-gradient-to-r from-[#030304] via-[#09090c] to-[#12080a] border-r-2 border-crimson-600 shadow-[0_0_25px_rgba(229,56,59,0.4)]"
              animate={reducedMotion ? { opacity: isOpen ? 0 : 1 } : { rotateY: isOpen ? -92 : 0 }}
              transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Ornate Iron Lattice Patterns */}
              <div className="absolute inset-4 border border-crimson-900/50" />
              <div className="absolute inset-8 border border-white/5" />
              <div className="absolute inset-12 border border-crimson-950/60" />

              {/* Vertical Iron Spikes */}
              {[0.2, 0.4, 0.6, 0.8].map((pct) => (
                <div
                  key={pct}
                  className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-crimson-700/40 to-transparent"
                  style={{ left: `${pct * 100}%` }}
                />
              ))}

              {/* Center Diamond Insignia */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rotate-45 border-2 border-crimson-600/70 bg-black/80 shadow-glow-crimson" />
              </div>

              {/* Inner Glowing Seam */}
              <div className="absolute top-0 bottom-0 right-0 w-1 bg-crimson-500 shadow-[0_0_15px_#e5383b]" />
            </motion.div>
          </div>

          {/* Right Iron Door */}
          <div className="relative flex-1 h-full overflow-hidden gate-perspective">
            <motion.div
              className="absolute inset-0 gate-door-right bg-gradient-to-l from-[#030304] via-[#09090c] to-[#12080a] border-l-2 border-crimson-600 shadow-[0_0_25px_rgba(229,56,59,0.4)]"
              animate={reducedMotion ? { opacity: isOpen ? 0 : 1 } : { rotateY: isOpen ? 92 : 0 }}
              transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Ornate Iron Lattice Patterns */}
              <div className="absolute inset-4 border border-crimson-900/50" />
              <div className="absolute inset-8 border border-white/5" />
              <div className="absolute inset-12 border border-crimson-950/60" />

              {/* Vertical Iron Spikes */}
              {[0.2, 0.4, 0.6, 0.8].map((pct) => (
                <div
                  key={pct}
                  className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-crimson-700/40 to-transparent"
                  style={{ left: `${pct * 100}%` }}
                />
              ))}

              {/* Center Diamond Insignia */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rotate-45 border-2 border-crimson-600/70 bg-black/80 shadow-glow-crimson" />
              </div>

              {/* Inner Glowing Seam */}
              <div className="absolute top-0 bottom-0 left-0 w-1 bg-crimson-500 shadow-[0_0_15px_#e5383b]" />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
