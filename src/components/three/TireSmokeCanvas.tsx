"use client";

import { useEffect, useRef } from "react";

interface TireSmokeCanvasProps {
  active: boolean;
  theme: "dark" | "light";
}

interface Puff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  grow: number;
}

/**
 * Volumetric billowing tire smoke trailing behind the White R2 during its
 * left-to-right launch entrance, dissipating smoothly once the bike brakes.
 */
export default function TireSmokeCanvas({
  active,
  theme,
}: TireSmokeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const puffs: Puff[] = [];
    let emitElapsed = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let last = performance.now();

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Emit dense smoke puffs from left -> right matching the bike's rear wheel path
      if (active && emitElapsed < 2.65) {
        emitElapsed += dt;
        const progress = Math.min(emitElapsed / 2.2, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const originX = canvas.width * (0.04 + eased * 0.52);
        const originY = canvas.height * 0.68;

        for (let i = 0; i < 3; i++) {
          puffs.push({
            x: originX + (Math.random() - 0.5) * 38,
            y: originY + (Math.random() - 0.5) * 20,
            vx: -45 - Math.random() * 65,
            vy: -12 - Math.random() * 28,
            radius: 26 + Math.random() * 28,
            alpha: 0.28 + Math.random() * 0.16,
            grow: 38 + Math.random() * 34,
          });
        }
      }

      const rgb = theme === "light" ? "100, 116, 139" : "210, 226, 255";

      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.radius += p.grow * dt;
        p.alpha -= dt * 0.17;

        if (p.alpha <= 0.005) {
          puffs.splice(i, 1);
          continue;
        }

        const grad = ctx.createRadialGradient(
          p.x,
          p.y,
          p.radius * 0.1,
          p.x,
          p.y,
          p.radius
        );
        grad.addColorStop(0, `rgba(${rgb}, ${p.alpha})`);
        grad.addColorStop(0.55, `rgba(${rgb}, ${p.alpha * 0.45})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (active || puffs.length > 0) {
        rafId = requestAnimationFrame(loop);
      }
    };

    if (active) {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [active, theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[4] h-full w-full"
    />
  );
}
