"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";

interface TattooNameProps {
  active: boolean;
  /** When true, smoothly glides the filled name upward toward the hero heading */
  movingToHero?: boolean;
  /** Subtle final fade as the gate swings open into the hero */
  fadingOut?: boolean;
  reducedMotion?: boolean;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function TattooName({
  active,
  movingToHero = false,
  fadingOut = false,
  reducedMotion = false,
}: TattooNameProps) {
  const [filled, setFilled] = useState(reducedMotion);

  const nameParts = PROFILE.name.trim().split(/\s+/);
  const firstName = nameParts[0] || "Kishan";
  const lastName = nameParts.slice(1).join(" ") || "Tiwari";

  useEffect(() => {
    if (!active) return;
    if (reducedMotion) {
      setFilled(true);
      return;
    }
    setFilled(false);
    // Stroke outline finishes ~2.35s, then ink fills both words
    const fillTimer = setTimeout(() => setFilled(true), 2300);
    return () => clearTimeout(fillTimer);
  }, [active, reducedMotion]);

  if (!active) return null;

  const targetY = fadingOut ? "-26vh" : movingToHero ? "-22vh" : "0vh";
  const targetScale = fadingOut ? 0.58 : movingToHero ? 0.68 : 1;
  const targetOpacity = fadingOut ? 0 : 1;

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none px-4 sm:px-6 overflow-hidden"
      initial={{ opacity: 1, y: "0vh", scale: 1 }}
      animate={{
        opacity: targetOpacity,
        y: targetY,
        scale: targetScale,
      }}
      transition={{
        duration: fadingOut ? 0.85 : 0.9,
        ease: EASE_OUT_EXPO,
      }}
    >
      {/* SVG Ink Bleed Filter */}
      <svg className="absolute w-0 h-0" aria-hidden="true">
        <defs>
          <filter id="inkBleed" x="-15%" y="-15%" width="130%" height="130%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.035"
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={reducedMotion ? 0 : 2.2}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div className="relative text-center max-w-4xl w-full">
        {/* Moving tattoo needle tip indicator */}
        {!reducedMotion && !filled && (
          <motion.div
            className="hidden sm:block absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-crimson-500 shadow-[0_0_16px_rgba(229,56,59,0.95)] pointer-events-none z-30"
            initial={{ left: "10%", opacity: 0, y: -4 }}
            animate={{
              left: ["10%", "46%", "52%", "88%"],
              y: [-8, 10, -10, 6],
              opacity: [0, 1, 1, 0],
            }}
            transition={{ duration: 2.35, ease: "easeInOut" }}
          />
        )}

        {/* Primary Tattoo-Ink Name SVG */}
        <div className="relative flex justify-center items-center py-2 sm:py-4 w-full">
          <svg
            viewBox="0 0 920 150"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label={PROFILE.name}
            className="w-full max-w-[92vw] sm:max-w-3xl h-auto overflow-visible"
            style={{ filter: reducedMotion ? undefined : "url(#inkBleed)" }}
          >
            {/* Stroke Outline Pass: "Kishan" (off-white ink line) */}
            <motion.text
              x="448"
              y="84"
              textAnchor="end"
              dominantBaseline="middle"
              fill="transparent"
              stroke="#f5f5f7"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="900"
              initial={{ strokeDashoffset: reducedMotion ? 0 : 900, opacity: reducedMotion ? 0 : 1 }}
              animate={{ strokeDashoffset: 0, opacity: filled ? 0.15 : 1 }}
              transition={{
                strokeDashoffset: { duration: 1.3, ease: EASE_OUT_EXPO },
                opacity: { duration: 0.6, delay: filled ? 0.2 : 0 },
              }}
              style={{
                fontFamily: "var(--font-display), 'Pirata One', Georgia, serif",
                fontSize: "96px",
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              {firstName}
            </motion.text>

            {/* Stroke Outline Pass: "Tiwari" (deep crimson ink line) */}
            <motion.text
              x="472"
              y="84"
              textAnchor="start"
              dominantBaseline="middle"
              fill="transparent"
              stroke="#e5383b"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="900"
              initial={{ strokeDashoffset: reducedMotion ? 0 : 900, opacity: reducedMotion ? 0 : 1 }}
              animate={{ strokeDashoffset: 0, opacity: filled ? 0.2 : 1 }}
              transition={{
                strokeDashoffset: { duration: 1.35, delay: 0.95, ease: EASE_OUT_EXPO },
                opacity: { duration: 0.6, delay: filled ? 0.2 : 0 },
              }}
              style={{
                fontFamily: "var(--font-display), 'Pirata One', Georgia, serif",
                fontSize: "96px",
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              {lastName}
            </motion.text>

            {/* Ink Fill Pass: "Kishan" in off-white */}
            <motion.text
              x="448"
              y="84"
              textAnchor="end"
              dominantBaseline="middle"
              fill="#f5f5f7"
              stroke="#f5f5f7"
              strokeWidth="0.6"
              initial={{ opacity: reducedMotion ? 1 : 0 }}
              animate={{ opacity: filled ? 1 : 0 }}
              transition={{ duration: 0.85, ease: "easeOut" }}
              style={{
                fontFamily: "var(--font-display), 'Pirata One', Georgia, serif",
                fontSize: "96px",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                filter: "drop-shadow(0 0 14px rgba(245,245,247,0.22))",
              }}
            >
              {firstName}
            </motion.text>

            {/* Ink Fill Pass: "Tiwari" in deep red */}
            <motion.text
              x="472"
              y="84"
              textAnchor="start"
              dominantBaseline="middle"
              fill="#c1121f"
              stroke="#e5383b"
              strokeWidth="0.8"
              initial={{ opacity: reducedMotion ? 1 : 0 }}
              animate={{ opacity: filled ? 1 : 0 }}
              transition={{ duration: 0.85, delay: reducedMotion ? 0 : 0.15, ease: "easeOut" }}
              style={{
                fontFamily: "var(--font-display), 'Pirata One', Georgia, serif",
                fontSize: "96px",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                filter: "drop-shadow(0 0 22px rgba(193,18,31,0.65))",
              }}
            >
              {lastName}
            </motion.text>
          </svg>
        </div>

        {/* Thin red underline sweep */}
        <motion.div
          className="h-[2px] mx-auto bg-gradient-to-r from-transparent via-crimson-600 to-transparent shadow-[0_0_12px_rgba(193,18,31,0.75)] origin-left"
          initial={{ scaleX: reducedMotion ? 1 : 0, opacity: reducedMotion ? 1 : 0 }}
          animate={{
            scaleX: filled ? 1 : 0,
            opacity: filled ? 1 : 0,
          }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          style={{ width: "min(360px, 65vw)" }}
        />

        {/* Subtle ink drips beneath "Tiwari" */}
        {!reducedMotion && !movingToHero && (
          <div className="relative h-6 flex justify-center pl-24 sm:pl-40 gap-8 sm:gap-12 overflow-visible">
            {[0, 1, 2].map((idx) => (
              <motion.div
                key={idx}
                className="w-[3px] bg-gradient-to-b from-crimson-600 to-transparent rounded-full"
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: filled ? [0, 18, 28] : 0,
                  opacity: filled ? [0, 0.85, 0] : 0,
                  y: [0, 6, 18],
                }}
                transition={{
                  duration: 1.5,
                  delay: 0.15 + idx * 0.22,
                  repeat: Infinity,
                  repeatDelay: 2.2,
                }}
              />
            ))}
          </div>
        )}

        {/* Tagline Reveal (fades away once gliding to hero) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{
            opacity: filled && !movingToHero && !fadingOut ? 1 : 0,
            y: filled ? 0 : 12,
          }}
          transition={{ duration: 0.55, delay: movingToHero ? 0 : 0.2 }}
          className="mt-1"
        >
          <p className="text-xs sm:text-sm md:text-base font-mono uppercase tracking-[0.22em] text-slate-300">
            {PROFILE.tagline}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
