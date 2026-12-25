"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PROFILE } from "@/data/profile";

interface SpherePoint {
  x: number;
  y: number;
  z: number;
}

/**
 * Generates evenly distributed points on a unit sphere (Fibonacci lattice).
 */
function createSpherePoints(count: number): SpherePoint[] {
  const points: SpherePoint[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = count === 1 ? 0 : 1 - (i / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;

    points.push({
      x: Math.cos(theta) * radiusAtY,
      y,
      z: Math.sin(theta) * radiusAtY,
    });
  }

  return points;
}

export default function TechSphere() {
  const skills = PROFILE.skills;
  const points = useMemo(() => createSpherePoints(skills.length), [skills.length]);

  // Split skills evenly for mobile opposing marquee rows
  const midpoint = Math.ceil(skills.length / 2);
  const topRowSkills = useMemo(() => skills.slice(0, midpoint), [skills, midpoint]);
  const bottomRowSkills = useMemo(() => skills.slice(midpoint), [skills, midpoint]);

  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Mutable animation state (kept in refs to avoid React re-renders each frame)
  const rotRef = useRef({ x: 0.22, y: 0 });
  const velRef = useRef({ x: 0.0005, y: 0.0028 });
  const draggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const hoveredRef = useRef<number | null>(null);

  useEffect(() => {
    hoveredRef.current = hoveredIdx;
  }, [hoveredIdx]);

  // Track reduced-motion preference & tab visibility
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMqChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMqChange);

    const onVisibility = () => setIsTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      mq.removeEventListener("change", onMqChange);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // Pause animation when scrolled off screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // 3D sphere animation loop (desktop only via direct DOM transform updates)
  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    const radius = 158;
    const perspective = 460;

    const applyTransforms = () => {
      const { x: rx, y: ry } = rotRef.current;
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);

      for (let i = 0; i < points.length; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const p = points[i];

        // Rotate around Y axis
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;

        // Rotate around X axis
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const depthFactor = perspective / (perspective - z2 * radius);
        const screenX = x1 * radius * depthFactor;
        const screenY = y2 * radius * depthFactor;

        // Map z2 [-1, 1] to clean visual scale & opacity
        const normZ = (z2 + 1) / 2;
        const scale = 0.72 + normZ * 0.42;
        const opacity = 0.28 + normZ * 0.72;
        const zIndex = Math.round(normZ * 100);

        el.style.transform = `translate(-50%, -50%) translate3d(${screenX.toFixed(1)}px, ${screenY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = hoveredRef.current === i ? "1" : opacity.toFixed(3);
        el.style.zIndex = hoveredRef.current === i ? "200" : String(zIndex);
      }
    };

    // Draw initial positions immediately even before scrolling/playing
    applyTransforms();

    const shouldRun = isVisible && !isTabHidden;
    if (!shouldRun) return;

    const tick = () => {
      const mediaDesktop = window.innerWidth >= 768;
      if (mediaDesktop) {
        if (!draggingRef.current) {
          // Gently return toward steady slow orbit after a drag
          const targetVy = hoveredRef.current !== null ? 0.0004 : 0.0026;
          const targetVx = hoveredRef.current !== null ? 0 : 0.00045;
          velRef.current.x += (targetVx - velRef.current.x) * 0.04;
          velRef.current.y += (targetVy - velRef.current.y) * 0.04;
          rotRef.current.x += velRef.current.x;
          rotRef.current.y += velRef.current.y;
        }
        applyTransforms();
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [points, reducedMotion, isVisible, isTabHidden]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    draggingRef.current = true;
    setIsDragging(true);
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };

    const rotDeltaY = dx * 0.0065;
    const rotDeltaX = -dy * 0.0065;

    rotRef.current.y += rotDeltaY;
    rotRef.current.x += rotDeltaX;

    velRef.current.y = rotDeltaY * 0.7;
    velRef.current.x = rotDeltaX * 0.7;
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
  };

  const activeSkill = hoveredIdx !== null ? skills[hoveredIdx] : null;
  const pauseMarquee = reducedMotion || !isVisible || isTabHidden;

  return (
    <div ref={containerRef} className="relative z-10 w-full mt-10 mb-6 px-4 sm:px-6 overflow-hidden">
      {/* Subtle section divider label */}
      <div className="flex items-center justify-center gap-3 mb-4">
        <span className="h-px w-8 bg-crimson-900/70" aria-hidden="true" />
        <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-slate-400">
          Tech Stack · <span className="hidden md:inline">Drag to Rotate</span>
          <span className="md:hidden">Updated CV Skills</span>
        </p>
        <span className="h-px w-8 bg-crimson-900/70" aria-hidden="true" />
      </div>

      {/* Reduced motion: clean static wrap grid */}
      {reducedMotion ? (
        <ul
          className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto py-4"
          aria-label="Technical skills from CV"
        >
          {skills.map((skill) => (
            <li
              key={skill.name}
              className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#0b0b0e] border border-white/10 text-slate-200"
            >
              {skill.name}
            </li>
          ))}
        </ul>
      ) : (
        <>
          {/* DESKTOP (md+): Interactive 3D Rotating Tag Sphere */}
          <div className="hidden md:flex flex-col items-center">
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              aria-label="Interactive 3D rotating tech stack sphere. Drag to rotate or hover a skill to highlight."
              className={`relative w-full max-w-[540px] h-[380px] select-none touch-none ${
                isDragging ? "cursor-grabbing" : "cursor-grab"
              }`}
            >
              {/* Subtle precision rings behind sphere */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[316px] h-[316px] rounded-full border border-crimson-900/35"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[316px] h-[110px] rounded-full border border-crimson-900/25"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full blur-[90px] opacity-20"
                style={{ background: "#c1121f" }}
              />

              {/* Projected 3D skill tags */}
              {skills.map((skill, idx) => {
                const isHovered = hoveredIdx === idx;
                const isLearning = skill.status === "Learning";
                return (
                  <button
                    key={skill.name}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    type="button"
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    onFocus={() => setHoveredIdx(idx)}
                    onBlur={() => setHoveredIdx(null)}
                    className={`absolute top-1/2 left-1/2 whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500 ${
                      isHovered
                        ? "bg-crimson-600 text-white border-crimson-400 shadow-[0_0_20px_rgba(229,56,59,0.7)]"
                        : isLearning
                        ? "bg-[#110809]/95 text-crimson-300 border-crimson-800/60"
                        : "bg-[#0a0a0d]/95 text-slate-200 border-white/10 hover:border-crimson-500"
                    }`}
                  >
                    {skill.name}
                  </button>
                );
              })}
            </div>

            {/* Subtle hover readout */}
            <div className="h-6 mt-1 flex items-center justify-center">
              <p className="text-[11px] font-mono text-slate-400 transition-opacity duration-200">
                {activeSkill ? (
                  <>
                    <span className="text-[#f5f5f7] font-semibold">{activeSkill.name}</span>
                    <span className="mx-2 text-crimson-500">/</span>
                    <span className="text-crimson-400">{activeSkill.category}</span>
                    {activeSkill.status === "Learning" && (
                      <span className="ml-2 text-amber-300">(Learning)</span>
                    )}
                  </>
                ) : (
                  <span className="text-slate-500">
                    {skills.length} skills from CV · hover to inspect
                  </span>
                )}
              </p>
            </div>
          </div>

          {/* MOBILE (< md): Two rows scrolling in opposite directions */}
          <div className="md:hidden w-full space-y-2.5 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            {/* Row 1: Leftward */}
            <div
              className="flex w-max tech-marquee-left gap-2.5"
              style={{ animationPlayState: pauseMarquee ? "paused" : "running" }}
            >
              {[...topRowSkills, ...topRowSkills].map((skill, idx) => (
                <span
                  key={`top-${skill.name}-${idx}`}
                  className="shrink-0 px-3 py-1.5 rounded-lg text-xs font-mono bg-[#0b0b0e] border border-white/10 text-slate-200"
                >
                  {skill.name}
                </span>
              ))}
            </div>

            {/* Row 2: Rightward */}
            <div
              className="flex w-max tech-marquee-right gap-2.5"
              style={{ animationPlayState: pauseMarquee ? "paused" : "running" }}
            >
              {[...bottomRowSkills, ...bottomRowSkills].map((skill, idx) => (
                <span
                  key={`bot-${skill.name}-${idx}`}
                  className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-mono border ${
                    skill.status === "Learning"
                      ? "bg-[#120809] border-crimson-800/50 text-crimson-300"
                      : "bg-[#0b0b0e] border-white/10 text-slate-200"
                  }`}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
