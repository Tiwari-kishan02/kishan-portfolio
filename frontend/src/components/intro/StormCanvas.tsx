"use client";

import { useEffect, useRef } from "react";
import { generateLightningTree, renderLightningOnCanvas, LightningTree } from "./LightningBolt";

interface StormCanvasProps {
  active: boolean;
  reduceFlashing?: boolean;
}

interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
  opacity: number;
}

export default function StormCanvas({ active, reduceFlashing }: StormCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flashOpacityRef = useRef<number>(0);
  const activeTreeRef = useRef<LightningTree | null>(null);
  const treeLifeRef = useRef<number>(0);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2);

    let width = window.innerWidth;
    let height = window.innerHeight;

    const onResize = () => {
      if (!canvas) return;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };
    onResize();
    window.addEventListener("resize", onResize);

    // Initialise rain particles (lower on mobile to preserve resources)
    const rainCount = isMobile ? Math.min(75, Math.floor(width / 10)) : Math.min(220, Math.floor(width / 7));
    const rain: RainDrop[] = Array.from({ length: rainCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: Math.random() * 20 + 8,
      speed: Math.random() * 12 + 14,
      opacity: Math.random() * 0.35 + 0.1,
    }));

    // Trigger primary lightning strike shortly after start
    const triggerStrike = () => {
      const startX = width * (0.35 + Math.random() * 0.3);
      const endX = width * (0.45 + (Math.random() - 0.5) * 0.2);
      const endY = height * (0.65 + Math.random() * 0.2);

      activeTreeRef.current = generateLightningTree(
        { x: startX, y: 0 },
        { x: endX, y: endY },
        { maxDisplacement: isMobile ? 50 : 75, branchProbability: isMobile ? 0.35 : 0.45, depth: isMobile ? 4 : 5 }
      );
      treeLifeRef.current = 14;
      flashOpacityRef.current = reduceFlashing ? 0.35 : 0.85;
    };

    // Staggered strikes (strictly <= 2 per second for WCAG photosafety)
    const timer1 = setTimeout(triggerStrike, 400);
    const timer2 = setTimeout(triggerStrike, 2100);

    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Dark storm atmosphere background
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, "#080608");
      skyGrad.addColorStop(0.5, "#0d0406");
      skyGrad.addColorStop(1, "#050505");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // Flash overlay
      if (flashOpacityRef.current > 0.01) {
        ctx.fillStyle = `rgba(240, 246, 255, ${flashOpacityRef.current})`;
        ctx.fillRect(0, 0, width, height);
        flashOpacityRef.current *= 0.84;
      }

      // Render lightning bolt
      if (activeTreeRef.current && treeLifeRef.current > 0) {
        renderLightningOnCanvas(ctx, activeTreeRef.current, {
          glowColor: "#c1121f",
          coreColor: "#ffffff",
          reducedFlash: isMobile,
        });
        treeLifeRef.current--;
      }

      // Render rain drops
      ctx.strokeStyle = "rgba(180, 200, 220, 0.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const drop of rain) {
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x - 1.5, drop.y + drop.len);
        drop.y += drop.speed;
        drop.x -= 0.7;
        if (drop.y > height) {
          drop.y = -drop.len;
          drop.x = Math.random() * width;
        }
      }
      ctx.stroke();

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [active, reduceFlashing]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-10 w-full h-full"
      aria-hidden="true"
    />
  );
}
