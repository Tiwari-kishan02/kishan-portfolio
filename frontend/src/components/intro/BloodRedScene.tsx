"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { generateLightningTree, renderLightningOnCanvas, LightningTree } from "./LightningBolt";

interface Ember {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  life: number;
  maxLife: number;
}

export default function BloodRedScene({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const veinsRef = useRef<LightningTree[]>([]);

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

    // Generate crawling capillary red veins
    const veinCount = 4;
    veinsRef.current = Array.from({ length: veinCount }, (_, i) => {
      const angle = (i / veinCount) * Math.PI * 2;
      const startX = width / 2;
      const startY = height / 2;
      const targetDist = Math.min(width, height) * 0.45;
      const endX = startX + Math.cos(angle) * targetDist;
      const endY = startY + Math.sin(angle) * targetDist;

      return generateLightningTree(
        { x: startX, y: startY },
        { x: endX, y: endY },
        { maxDisplacement: 40, branchProbability: 0.6, depth: 4, baseWidth: 1.8 }
      );
    });

    // Embers
    const emberCount = Math.min(65, Math.floor(width / 18));
    const embers: Ember[] = Array.from({ length: emberCount }, () => ({
      x: Math.random() * width,
      y: height + Math.random() * 80,
      size: Math.random() * 2.5 + 1.2,
      speedY: Math.random() * 1.5 + 0.8,
      speedX: (Math.random() - 0.5) * 0.8,
      opacity: Math.random() * 0.7 + 0.3,
      life: 0,
      maxLife: Math.random() * 120 + 80,
    }));

    let frame = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep vignette with pulsating red core
      const pulse = Math.sin(frame * 0.05) * 0.15 + 0.85;
      const coreGrad = ctx.createRadialGradient(
        width / 2,
        height / 2,
        40 * pulse,
        width / 2,
        height / 2,
        width * 0.65
      );
      coreGrad.addColorStop(0, `rgba(186, 24, 27, ${0.45 * pulse})`);
      coreGrad.addColorStop(0.4, `rgba(102, 7, 8, ${0.35 * pulse})`);
      coreGrad.addColorStop(1, "rgba(5, 5, 5, 0.95)");

      ctx.fillStyle = coreGrad;
      ctx.fillRect(0, 0, width, height);

      // Render crawling red veins
      veinsRef.current.forEach((veinTree) => {
        renderLightningOnCanvas(ctx, veinTree, {
          glowColor: "rgba(229, 56, 59, 0.6)",
          coreColor: "#ba181b",
          reducedFlash: true,
        });
      });

      // Render Embers floating upward
      ctx.save();
      embers.forEach((e) => {
        e.y -= e.speedY;
        e.x += e.speedX;
        e.life++;

        if (e.y < -20 || e.life > e.maxLife) {
          e.y = height + 10;
          e.x = Math.random() * width;
          e.life = 0;
        }

        const alpha = Math.sin((e.life / e.maxLife) * Math.PI) * e.opacity;
        ctx.fillStyle = `rgba(229, 56, 59, ${alpha})`;
        ctx.shadowColor = "#ff4d6d";
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      frame++;
      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
    };
  }, [active]);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full" aria-hidden="true" />
      {/* Heavy vignette shadow borders */}
      <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.95)]" />
    </div>
  );
}
