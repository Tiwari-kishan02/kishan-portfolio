"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

interface GateTransitionProps {
  active: boolean;
  onComplete: () => void;
}

export default function GateTransition({ active, onComplete }: GateTransitionProps) {
  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(onComplete, 900);
    return () => clearTimeout(timer);
  }, [active, onComplete]);

  if (!active) return null;

  return (
    <motion.div
      className="absolute inset-0 z-50 pointer-events-none"
      style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(220,240,255,0.95) 0%, rgba(255,255,255,0.7) 60%, transparent 100%)" }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: [0, 0.8, 1, 1], scale: [0.6, 1, 1.5, 3] }}
      transition={{ duration: 0.85, ease: [0.4, 0, 0.6, 1] }}
    />
  );
}
