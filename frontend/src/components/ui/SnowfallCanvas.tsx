"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

interface Snowflake {
  x: number;
  y: number;
  depth: number; // 0 (distant, small, slow) -> 1 (near, larger, faster)
  size: number;
  speedY: number;
  driftAmp: number;
  driftFreq: number;
  driftPhase: number;
  baseAlpha: number;
}

export default function SnowfallCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const pathnameRef = useRef(pathname);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    pathnameRef.current = pathname;
  }, [pathname]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMqChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMqChange);
    return () => mq.removeEventListener("change", onMqChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let isMobile = width < 768;
    let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2);

    const makeFlake = (randomY: boolean): Snowflake => {
      const depth = Math.random();
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -10 - Math.random() * 20,
        depth,
        size: 0.9 + depth * 2.5,
        speedY: 0.35 + depth * 1.15,
        driftAmp: 0.15 + depth * 0.45,
        driftFreq: 0.004 + Math.random() * 0.006,
        driftPhase: Math.random() * Math.PI * 2,
        baseAlpha: 0.16 + depth * 0.42,
      };
    };

    const targetCount = () => (isMobile ? 52 : 115);
    let flakes: Snowflake[] = [];

    const syncFlakeCount = () => {
      const desired = targetCount();
      if (flakes.length < desired) {
        while (flakes.length < desired) flakes.push(makeFlake(true));
      } else if (flakes.length > desired) {
        flakes = flakes.slice(0, desired);
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      isMobile = width < 768;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      syncFlakeCount();
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    // Scroll tracking for slight smooth speed boost + hero boundary clipping
    let lastScrollY = window.scrollY;
    let scrollBoost = 0;
    let currentOpacity = 0;
    let rafId = 0;
    let running = !document.hidden;
    let time = 0;

    const onScroll = () => {
      const nowY = window.scrollY;
      const delta = nowY - lastScrollY;
      lastScrollY = nowY;
      // Add subtle directional boost proportional to scroll speed (capped)
      scrollBoost = Math.max(-2.2, Math.min(3.4, scrollBoost + delta * 0.025));
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const renderFrame = () => {
      if (!running) return;

      time += 1;

      // Determine visibility and top clip boundary so Hero screen has zero snow
      const isHome = pathnameRef.current === "/";
      let targetOpacity = 1;
      let clipTop = 0;

      if (isHome) {
        const heroEl = document.getElementById("hero");
        if (heroEl) {
          const rect = heroEl.getBoundingClientRect();
          // Strictly clip anything above the bottom edge of #hero
          clipTop = Math.max(0, Math.round(rect.bottom));
          const revealedHeight = height - rect.bottom;
          // Smoothly fade in once the second section starts entering viewport
          targetOpacity = Math.max(0, Math.min(1, revealedHeight / (height * 0.35)));
        }
      }

      // Smooth fade transition (zero hard pop)
      currentOpacity += (targetOpacity - currentOpacity) * 0.08;
      if (Math.abs(targetOpacity - currentOpacity) < 0.004) {
        currentOpacity = targetOpacity;
      }

      container.style.opacity = currentOpacity.toFixed(3);
      container.style.clipPath = clipTop > 0 ? `inset(${clipTop}px 0px 0px 0px)` : "none";

      // Decay scroll speed boost smoothly
      scrollBoost *= 0.92;
      if (Math.abs(scrollBoost) < 0.01) scrollBoost = 0;

      // Skip canvas drawing work when completely invisible on top of Hero
      if (currentOpacity > 0.005) {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i];
          const depthFactor = 0.55 + f.depth * 0.7;

          f.y += f.speedY + scrollBoost * depthFactor * 0.75;
          f.x += Math.sin(time * f.driftFreq + f.driftPhase) * f.driftAmp + 0.08 * f.depth;

          // Wrap seamlessly across all edges (no gaps or restarts)
          if (f.y > height + 10) {
            f.y = -8;
            f.x = Math.random() * width;
          } else if (f.y < -12) {
            f.y = height + 8;
            f.x = Math.random() * width;
          }

          if (f.x > width + 10) f.x = -8;
          if (f.x < -10) f.x = width + 8;

          ctx.globalAlpha = f.baseAlpha;
          // Subtle icy off-white tint matching the dark crimson palette
          ctx.fillStyle = f.depth > 0.7 ? "#f5f5f7" : "#dce1ea";
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(rafId);
      } else {
        running = true;
        lastScrollY = window.scrollY;
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    rafId = requestAnimationFrame(renderFrame);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[1] pointer-events-none select-none overflow-hidden"
      style={{ opacity: 0 }}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
