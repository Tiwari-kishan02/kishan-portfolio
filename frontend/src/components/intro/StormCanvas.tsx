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
  const rafRef = useRef<number>(0);
  const flashOpacityRef = useRef<number>(0);
  const activeTreeRef = useRef<LightningTree | null>(null);
  const treeLifeRef = useRef<number>(0);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    // Initialise rain particles (capped for performance)
    const rainCount = Math.min(220, Math.floor(width / 7));
    const rain: RainDrop[] = Array.from({ length: rainCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: Math.random() * 22 + 10,
      speed: Math.random() * 14 + 16,
      opacity: Math.random() * 0.4 + 0.15,
    }));

    // Trigger primary lightning strike shortly after start
    const triggerStrike = () => {
      const startX = width * (0.35 + Math.random() * 0.3);
      const endX = width * (0.45 + (Math.random() - 0.5) * 0.2);
      const endY = height * (0.65 + Math.random() * 0.2);

      activeTreeRef.current = generateLightningTree(
        { x: startX, y: 0 },
        { x: endX, y: endY },
        { maxDisplacement: 75, branchProbability: 0.45, depth: 5 }
      );
      treeLifeRef.current = 14; // frames visible
      flashOpacityRef.current = reduceFlashing ? 0.35 : 0.85;
    };

    // Staggered strikes (strictly <= 2 per second for WCAG photosafety)
    const timer1 = setTimeout(triggerStrike, 400);
    const timer2 = setTimeout(triggerStrike, 2100);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Dark storm atmosphere background
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, "#080608");
      skyGrad.addColorStop(0.5, "#0d0406");
      skyGrad.addColorStop(1, "#050505");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // Rolling clouds lit by crimson back-glow
      ctx.save();
      const cloudGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.1,
        20,
        width * 0.5,
        height * 0.3,
        width * 0.7
      );
      cloudGrad.addColorStop(0, "rgba(120, 0, 0, 0.28)");
      cloudGrad.addColorStop(1, "rgba(5, 5, 5, 0)");
      ctx.fillStyle = cloudGrad;
      ctx.fillRect(0, 0, width, height * 0.6);
      ctx.restore();

      // Render Active Lightning Bolt
      if (activeTreeRef.current && treeLifeRef.current > 0) {
        renderLightningOnCanvas(ctx, activeTreeRef.current, {
          glowColor: "rgba(229, 56, 59, 0.95)",
          coreColor: "#ffffff",
          reducedFlash: reduceFlashing,
        });
        treeLifeRef.current--;
        if (treeLifeRef.current <= 0) {
          activeTreeRef.current = null;
        }
      }

      // Flash overlay
      if (flashOpacityRef.current > 0.01) {
        ctx.save();
        ctx.fillStyle = reduceFlashing
          ? `rgba(186, 24, 27, ${flashOpacityRef.current * 0.4})`
          : `rgba(255, 230, 235, ${flashOpacityRef.current})`;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
        flashOpacityRef.current *= 0.82; // Fast decay
      }

      // Render Rain Particles
      ctx.save();
      ctx.strokeStyle = "rgba(180, 200, 220, 0.45)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let i = 0; i < rain.length; i++) {
        const drop = rain[i];
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x + 3, drop.y + drop.len); // slight wind slant

        drop.y += drop.speed;
        drop.x += 1.8;
        if (drop.y > height) {
          drop.y = -drop.len;
          drop.x = Math.random() * width;
        }
      }
      ctx.stroke();
      ctx.restore();

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(timer1);
      clearTimeout(timer2);
      window.removeEventListener("resize", onResize);
    };
  }, [active, reduceFlashing]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-10"
      aria-hidden="true"
    />
  );
}
