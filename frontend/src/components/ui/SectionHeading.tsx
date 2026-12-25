"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
  align?: "center" | "left";
}

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  className = "mb-14",
  align = "center",
}: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const words = title.split(" ");
  let charCounter = 0;

  return (
    <div
      ref={ref}
      className={`${align === "center" ? "text-center" : "text-left"} ${className}`}
    >
      <p className="text-xs font-mono uppercase tracking-[0.22em] text-crimson-400 mb-2.5">
        {eyebrow}
      </p>

      <h2
        aria-label={title}
        className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-[-0.03em] text-[#f5f5f7] mb-4"
      >
        {words.map((word, wIdx) => (
          <span key={wIdx} className="inline-block whitespace-nowrap">
            {Array.from(word).map((char, cIdx) => {
              const delay = charCounter * 0.025;
              charCounter += 1;

              if (reduced) {
                return (
                  <span key={cIdx} className="inline-block" aria-hidden="true">
                    {char}
                  </span>
                );
              }

              return (
                <span key={cIdx} className="inline-block overflow-hidden align-top" aria-hidden="true">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "105%", opacity: 0 }}
                    animate={isInView ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
                    transition={{
                      duration: 0.45,
                      delay,
                      ease: EASE_EDITORIAL,
                    }}
                  >
                    {char}
                  </motion.span>
                </span>
              );
            })}
            {wIdx < words.length - 1 && (
              <span className="inline-block w-[0.28em]" aria-hidden="true">
                &nbsp;
              </span>
            )}
          </span>
        ))}
      </h2>

      {/* Short crimson accent line that draws in */}
      <motion.div
        className={`h-[2.5px] w-16 rounded-full bg-crimson-600 origin-left ${
          align === "center" ? "mx-auto" : ""
        } ${subtitle ? "mb-4" : ""}`}
        initial={{ scaleX: reduced ? 1 : 0, opacity: reduced ? 1 : 0.4 }}
        animate={
          reduced || isInView
            ? { scaleX: 1, opacity: 1 }
            : { scaleX: 0, opacity: 0.4 }
        }
        transition={{ duration: 0.6, delay: 0.18, ease: EASE_EDITORIAL }}
      />

      {subtitle && (
        <motion.p
          initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 8 }}
          animate={reduced || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.5, delay: 0.25, ease: EASE_EDITORIAL }}
          className={`text-slate-300 text-sm sm:text-[15px] leading-relaxed font-normal ${
            align === "center" ? "max-w-lg mx-auto" : "max-w-lg"
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
