"use client";

import { motion } from "framer-motion";

interface GateDoorProps {
  side: "left" | "right";
  isOpen: boolean;
  reducedMotion: boolean;
}

export default function GateDoor({ side, isOpen, reducedMotion }: GateDoorProps) {
  const isLeft = side === "left";
  const targetRotate = isLeft ? -88 : 88;

  return (
    <div
      className="relative flex-1 h-full overflow-hidden"
      style={{
        perspective: "1200px",
        perspectiveOrigin: isLeft ? "right center" : "left center",
      }}
    >
      <motion.div
        className="absolute inset-0 gate-door"
        style={{ transformOrigin: isLeft ? "left center" : "right center" }}
        animate={reducedMotion ? {} : { rotateY: isOpen ? targetRotate : 0 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Door panel */}
        <div
          className="absolute inset-0"
          style={{
            background: isLeft
              ? "linear-gradient(to right, #0a0a0f 0%, #111218 40%, #1a1a2e 70%, #0d0d1a 100%)"
              : "linear-gradient(to left, #0a0a0f 0%, #111218 40%, #1a1a2e 70%, #0d0d1a 100%)",
          }}
        />

        {/* Stone/metal texture lines */}
        {[0.2, 0.4, 0.6, 0.8].map((pos) => (
          <div
            key={pos}
            className="absolute top-0 bottom-0 opacity-20"
            style={{
              left: `${pos * 100}%`,
              width: "1px",
              background: "linear-gradient(to bottom, transparent, rgba(100,80,40,0.6) 20%, rgba(100,80,40,0.3) 80%, transparent)",
            }}
          />
        ))}

        {/* Horizontal dividers */}
        {[0.25, 0.5, 0.75].map((pos) => (
          <div
            key={pos}
            className="absolute left-0 right-0 opacity-20"
            style={{
              top: `${pos * 100}%`,
              height: "1px",
              background: "linear-gradient(to right, transparent, rgba(100,80,40,0.5) 30%, rgba(100,80,40,0.5) 70%, transparent)",
            }}
          />
        ))}

        {/* Inner ornate border */}
        <div
          className="absolute inset-4 border opacity-30"
          style={{ borderColor: "rgba(120,100,50,0.5)" }}
        />
        <div
          className="absolute inset-8 border opacity-20"
          style={{ borderColor: "rgba(120,100,50,0.3)" }}
        />

        {/* Centre diamond ornament */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-12 h-12 rotate-45 opacity-40"
            style={{
              background: "radial-gradient(circle, rgba(100,80,40,0.6) 0%, transparent 70%)",
              border: "1px solid rgba(120,100,50,0.4)",
            }}
          />
        </div>

        {/* Top arch ornament */}
        <div
          className="absolute top-6 left-1/2 -translate-x-1/2 w-20 h-10 opacity-30"
          style={{
            borderTop: "1px solid rgba(120,100,50,0.5)",
            borderLeft: "1px solid rgba(120,100,50,0.5)",
            borderRight: "1px solid rgba(120,100,50,0.5)",
            borderRadius: "60px 60px 0 0",
          }}
        />

        {/* Glowing inner seam (the crack between doors) */}
        <div
          className="absolute top-0 bottom-0 w-1"
          style={{
            [isLeft ? "right" : "left"]: 0,
            background: "rgba(0, 229, 255, 0.6)",
            boxShadow: "0 0 12px rgba(0,229,255,0.8), 0 0 30px rgba(0,229,255,0.4), 0 0 60px rgba(0,229,255,0.2)",
          }}
        />

        {/* Top & bottom glow seams */}
        <div
          className="absolute left-0 right-0 h-1 top-0 opacity-50"
          style={{
            background: "rgba(0,229,255,0.4)",
            boxShadow: "0 0 10px rgba(0,229,255,0.6)",
          }}
        />
        <div
          className="absolute left-0 right-0 h-1 bottom-0 opacity-50"
          style={{
            background: "rgba(0,229,255,0.4)",
            boxShadow: "0 0 10px rgba(0,229,255,0.6)",
          }}
        />
      </motion.div>
    </div>
  );
}
