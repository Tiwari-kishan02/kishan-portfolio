"use client";

import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { useIntroTimeline } from "@/hooks/useIntroTimeline";
import { Eye, EyeOff, FastForward } from "lucide-react";

// Lazy load visual scene components so pre-screen renders instantly
const StormCanvas = dynamic(() => import("./StormCanvas"), { ssr: false });
const BloodRedScene = dynamic(() => import("./BloodRedScene"), { ssr: false });
const TattooName = dynamic(() => import("./TattooName"), { ssr: false });
const IntroStats = dynamic(() => import("./IntroStats"), { ssr: false });
const GateDoors = dynamic(() => import("./GateDoors"), { ssr: false });

export default function IntroController() {
  const {
    phase,
    reduceFlashing,
    reducedMotion,
    cameraShake,
    start,
    skip,
    toggleReduceFlashing,
  } = useIntroTimeline();

  if (phase === "done") return null;

  return (
    <AnimatePresence>
      <motion.div
        id="intro-container"
        key="intro-container"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.9, ease: "easeInOut" }}
        className={`fixed inset-0 z-[99999] bg-[#050505] overflow-hidden select-none ${
          cameraShake ? "animate-[shake_0.45s_ease-in-out]" : ""
        }`}
      >
        {/* Top Control Bar */}
        <div className="absolute top-5 right-6 z-50 flex items-center gap-3">
          {/* Reduce flashing effects toggle */}
          <button
            onClick={toggleReduceFlashing}
            title={reduceFlashing ? "Flashing reduced (safe mode on)" : "Reduce flashing effects"}
            aria-label="Toggle reduced flashing effects"
            className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 border transition-all ${
              reduceFlashing
                ? "bg-crimson-950/80 border-crimson-600 text-crimson-300 shadow-glow-crimson"
                : "bg-black/60 border-white/10 text-slate-400 hover:text-white"
            }`}
          >
            {reduceFlashing ? <EyeOff size={13} /> : <Eye size={13} />}
            <span className="hidden sm:inline">Safe FX</span>
          </button>

          {/* Skip intro button */}
          <button
            onClick={skip}
            title="Skip intro directly to portfolio"
            aria-label="Skip intro"
            className="px-3.5 py-1.5 rounded-lg bg-black/60 border border-crimson-900/60 text-slate-300 hover:text-white hover:border-crimson-600 transition-all text-xs font-mono flex items-center gap-1.5 shadow-sm min-h-[36px] cursor-pointer"
          >
            <span>Skip</span>
            <FastForward size={13} className="text-crimson-400" />
          </button>
        </div>

        {/* 0. Pre-screen: TAP TO AWAKEN */}
        {phase === "idle" && (
          <div
            onClick={start}
            className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer z-40 bg-black/95"
          >
            <motion.div
              animate={{ opacity: [0.35, 1, 0.35], scale: [0.98, 1.02, 0.98] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="text-center"
            >
              <p className="text-xs sm:text-sm font-mono tracking-[0.35em] text-crimson-400 uppercase drop-shadow-[0_0_15px_rgba(229,56,59,0.8)]">
                [ TAP TO AWAKEN ]
              </p>
            </motion.div>
          </div>
        )}

        {/* 1. THUNDER & STORM SCENE */}
        {(phase === "thunder" || phase === "blackout") && (
          <StormCanvas active={phase === "thunder"} reduceFlashing={reduceFlashing} />
        )}

        {/* 2. BLACKOUT -> BLOOD RED PULSE */}
        {(phase === "blackout" || phase === "tattoo" || phase === "stats") && (
          <BloodRedScene
            active={phase === "blackout" || phase === "tattoo" || phase === "stats"}
          />
        )}

        {/* 3. TATTOO-INK NAME (draws outline, fills off-white/deep-red, glides into hero) */}
        {(phase === "tattoo" || phase === "stats" || phase === "gate") && (
          <TattooName
            active={phase === "tattoo" || phase === "stats" || phase === "gate"}
            movingToHero={phase === "stats"}
            fadingOut={phase === "gate"}
            reducedMotion={reducedMotion}
          />
        )}

        {/* 4. STAT CARDS COUNT-UP */}
        {phase === "stats" && <IntroStats active={phase === "stats"} />}

        {/* 5. 3D IRON GATES SWING OPEN */}
        {phase === "gate" && (
          <GateDoors
            active={phase === "gate"}
            reducedMotion={reducedMotion}
            onOpenComplete={skip}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}
