"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";

export default function TattooName({ active }: { active: boolean }) {
  const [filled, setFilled] = useState(false);
  const [needlePos, setNeedlePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!active) return;
    // Stroke takes ~2.6s, then ink fills
    const fillTimer = setTimeout(() => setFilled(true), 2600);
    return () => clearTimeout(fillTimer);
  }, [active]);

  if (!active) return null;

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none px-6">
      {/* SVG Ink Filter for bleeding effect */}
      <svg className="absolute w-0 h-0" aria-hidden="true">
        <filter id="inkBleed" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <div className="relative text-center max-w-4xl w-full">
        {/* Needle tracking indicator */}
        <motion.div
          className="absolute w-2 h-2 rounded-full bg-crimson-500 shadow-glow-crimson pointer-events-none z-30"
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            x: ["-40%", "40%", "-30%", "30%"],
            y: [-10, 15, -15, 10],
          }}
          transition={{ duration: 2.6, ease: "easeInOut" }}
        />

        {/* Primary Gothic Calligraphy SVG Name */}
        <div className="relative flex justify-center items-center py-4">
          <svg
            viewBox="0 0 880 140"
            className="w-full max-w-3xl h-auto overflow-visible"
            style={{ filter: "url(#inkBleed)" }}
          >
            <defs>
              <linearGradient id="bloodGlowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="45%" stopColor="#ff4d6d" />
                <stop offset="85%" stopColor="#c1121f" />
                <stop offset="100%" stopColor="#780000" />
              </linearGradient>

              <linearGradient id="inkFillGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1a0203" />
                <stop offset="40%" stopColor="#4a0404" />
                <stop offset="80%" stopColor="#c1121f" />
                <stop offset="100%" stopColor="#e5383b" />
              </linearGradient>
            </defs>

            {/* Stroke Outline Pass (Needle Inking Animation) */}
            <motion.text
              x="50%"
              y="58%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="font-blackletter text-6xl md:text-8xl select-none"
              fill="transparent"
              stroke="url(#bloodGlowGrad)"
              strokeWidth="2.5"
              strokeDasharray="1400"
              initial={{ strokeDashoffset: 1400 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 2.6, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: "'Pirata One', 'Grenze Gotisch', 'UnifrakturMaguntia', 'Cinzel Decorative', Georgia, serif",
                letterSpacing: "0.06em",
              }}
            >
              {PROFILE.name}
            </motion.text>

            {/* Inked Fill Pass */}
            <motion.text
              x="50%"
              y="58%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="font-blackletter text-6xl md:text-8xl select-none"
              fill="url(#inkFillGrad)"
              stroke="#e5383b"
              strokeWidth="0.8"
              initial={{ opacity: 0 }}
              animate={{ opacity: filled ? 1 : 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              style={{
                fontFamily: "'Pirata One', 'Grenze Gotisch', 'UnifrakturMaguntia', 'Cinzel Decorative', Georgia, serif",
                letterSpacing: "0.06em",
                filter: "drop-shadow(0 0 25px rgba(229,56,59,0.7))",
              }}
            >
              {PROFILE.name}
            </motion.text>
          </svg>
        </div>

        {/* Ink Drips */}
        <div className="relative h-6 flex justify-center gap-12 overflow-visible">
          {[0, 1, 2, 3].map((drip, idx) => (
            <motion.div
              key={idx}
              className="w-1 bg-gradient-to-b from-crimson-600 to-transparent rounded-full"
              initial={{ height: 0, opacity: 0 }}
              animate={{
                height: filled ? [0, 24, 38] : 0,
                opacity: filled ? [0, 0.8, 0] : 0,
                y: [0, 10, 25],
              }}
              transition={{ duration: 1.8, delay: 0.2 + idx * 0.25, repeat: Infinity, repeatDelay: 2.5 }}
            />
          ))}
        </div>

        {/* Tagline Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: filled ? 1 : 0, y: filled ? 0 : 15 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-3"
        >
          <p className="text-sm md:text-base font-mono uppercase tracking-[0.25em] text-slate-300 drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
            {PROFILE.tagline}
          </p>
          <div className="w-24 h-px mx-auto mt-3 bg-gradient-to-r from-transparent via-crimson-500 to-transparent shadow-glow-crimson" />
        </motion.div>
      </div>
    </div>
  );
}
