"use client";

/**
 * AnimatedSection — reveals children with a Framer Motion animation
 * when the element is scrolled into view.
 *
 * Respects `prefers-reduced-motion`: when enabled the children are
 * rendered immediately without any transition.
 */

import React, { ReactNode, useRef } from "react";
import {
  motion,
  useInView,
  Variants,
  Transition,
} from "framer-motion";

export interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  /** Delay before the animation starts (seconds). Default: 0 */
  delay?: number;
  /** Direction from which the element slides in. Default: "up" */
  direction?: "up" | "left" | "right" | "none";
}

const getVariants = (direction: AnimatedSectionProps["direction"]): Variants => {
  const hiddenTranslate = (() => {
    switch (direction) {
      case "left":  return { x: -40, y: 0 };
      case "right": return { x: 40,  y: 0 };
      case "none":  return { x: 0,   y: 0 };
      case "up":
      default:      return { x: 0,   y: 40 };
    }
  })();

  return {
    hidden: { opacity: 0, ...hiddenTranslate },
    visible: { opacity: 1, x: 0, y: 0 },
  };
};

export default function AnimatedSection({
  children,
  className,
  delay = 0,
  direction = "up",
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Detect reduced-motion preference
  const prefersReduced =
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;

  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const variants = getVariants(direction);

  const transition: Transition = {
    duration: 0.6,
    delay,
    ease: [0.22, 1, 0.36, 1],
  };

  // If the user prefers reduced motion, skip animation entirely
  if (prefersReduced) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
