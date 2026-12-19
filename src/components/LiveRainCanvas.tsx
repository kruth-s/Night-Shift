"use client";

import React, { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
}

interface RainDrop {
  x: number;
  y: number;
  length: number;
  speed: number;
  opacity: number;
  width: number;
  color: string;
}

interface RainTarget {
  left: number;
  right: number;
  top: number;
  color: string;
}

interface Splash {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
}

const STAR_COLORS = ["#E2E8F0", "#C4B5FD", "#BAE6FD", "#FBCFE8", "#FEF08A"];
const RAIN_COLORS = [
  "205, 195, 235", // cool pale lavender-grey
  "190, 178, 228", // muted violet-silver
  "186, 216, 240", // soft steel cyan
  "224, 180, 220", // subtle magenta-tinted reflection
];

export function LiveRainCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let drops: RainDrop[] = [];
    let targets: RainTarget[] = [];
    let splashes: Splash[] = [];

    const measureTargets = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const parentRect = parent.getBoundingClientRect();
      const textNodes = parent.querySelectorAll<HTMLElement>(
        '[data-rain-text="true"] [data-rain-color]'
      );
      const textTargets: RainTarget[] = Array.from(textNodes).map((el) => {
        const rect = el.getBoundingClientRect();
        const baselineEl = el.querySelector<HTMLElement>(
          '[data-rain-baseline="true"]'
        );
        const baselineY = baselineEl
          ? baselineEl.getBoundingClientRect().top - parentRect.top
          : rect.bottom - parentRect.top;
        // Approximate top cap-line of neon text
        const capTop = rect.top - parentRect.top + rect.height * 0.14;
        return {
          left: rect.left - parentRect.left,
          right: rect.right - parentRect.left,
          top: Math.min(capTop, baselineY - 12),
          color: el.dataset.rainColor || "255,255,255",
        };
      });

      const ledgeNodes = parent.querySelectorAll<HTMLElement>(
        '[data-rain-ledge="true"]'
      );
      const ledgeTargets: RainTarget[] = Array.from(ledgeNodes).map((el) => {
        const rect = el.getBoundingClientRect();
        return {
          left: rect.left - parentRect.left,
          right: rect.right - parentRect.left,
          top: rect.top - parentRect.top,
          color: "225,220,248",
        };
      });

      targets = [...textTargets, ...ledgeTargets];
    };

    const createScene = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Tiny faint scattered stars in upper night sky
      const starCount = Math.min(110, Math.max(44, Math.floor(width / 14)));
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.68,
        size: Math.random() > 0.86 ? 1.8 : 1.1,
        alpha: 0.16 + Math.random() * 0.5,
        twinkleSpeed: 0.7 + Math.random() * 1.6,
        phase: Math.random() * Math.PI * 2,
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
      }));

      // Crisp, clearly visible falling rain streaks slanting slightly down-left (/)
      const dropCount = Math.min(205, Math.max(85, Math.floor(width / 7.2)));
      drops = Array.from({ length: dropCount }, () => ({
        x: Math.random() * (width + 180) - 60,
        y: Math.random() * height,
        length: 12 + Math.random() * 26,
        speed: 360 + Math.random() * 320,
        opacity: 0.14 + Math.random() * 0.28,
        width: Math.random() > 0.8 ? 1.15 : 0.85,
        color: RAIN_COLORS[Math.floor(Math.random() * RAIN_COLORS.length)],
      }));

      measureTargets();
    };

    createScene();
    const remeasureTimer = window.setTimeout(measureTargets, 400);
    window.addEventListener("resize", createScene);

    // Subtle slant down-left (/) matching the reference close-up
    const slantX = -0.145;
    let lastTime = performance.now();

    const spawnSplash = (x: number, y: number, color: string) => {
      const count = 2 + (Math.random() > 0.6 ? 1 : 0);
      for (let k = 0; k < count; k++) {
        splashes.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 75,
          vy: -35 - Math.random() * 55,
          life: 0,
          maxLife: 0.28 + Math.random() * 0.2,
          color,
        });
      }
      if (splashes.length > 90) {
        splashes.splice(0, splashes.length - 90);
      }
    };

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now * 0.001;

      ctx.clearRect(0, 0, width, height);

      // Draw fine pixel stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = prefersReducedMotion
          ? 1
          : 0.55 + 0.45 * Math.sin(t * s.twinkleSpeed + s.phase);
        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fillStyle = s.color;
        ctx.fillRect(Math.round(s.x), Math.round(s.y), s.size, s.size);
      }

      // Draw live falling rain streaks over sky & skyline
      ctx.globalAlpha = 1;
      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        const prevY = d.y + d.length;
        if (!prefersReducedMotion) {
          d.y += d.speed * dt;
          d.x += d.speed * slantX * dt;

          const headX = d.x + d.length * slantX;
          const headY = d.y + d.length;

          // React with neon text tops via [data-rain-color]
          for (let j = 0; j < targets.length; j++) {
            const tgt = targets[j];
            if (
              headX >= tgt.left &&
              headX <= tgt.right &&
              prevY < tgt.top &&
              headY >= tgt.top &&
              Math.random() < 0.42
            ) {
              spawnSplash(headX, tgt.top, tgt.color);
              d.y = -d.length - Math.random() * 60;
              d.x = Math.random() * (width + 200) - 40;
              break;
            }
          }

          if (d.y - d.length > height) {
            d.y = -d.length - Math.random() * 70;
            d.x = Math.random() * (width + 200) - 40;
          }
          if (d.x < -120) {
            d.x = width + Math.random() * 120;
            d.y = Math.random() * height * 0.6;
          }
        }

        const xEnd = d.x + d.length * slantX;
        const yEnd = d.y + d.length;

        const grad = ctx.createLinearGradient(d.x, d.y, xEnd, yEnd);
        grad.addColorStop(0, `rgba(${d.color}, 0)`);
        grad.addColorStop(0.55, `rgba(${d.color}, ${d.opacity * 0.7})`);
        grad.addColorStop(1, `rgba(${d.color}, ${d.opacity * 1.2})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = d.width;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(xEnd, yEnd);
        ctx.stroke();
      }

      // Draw colored neon rain splashes on NIGHT / SHIFT tubes
      for (let i = splashes.length - 1; i >= 0; i--) {
        const sp = splashes[i];
        sp.life += dt;
        if (sp.life >= sp.maxLife) {
          splashes.splice(i, 1);
          continue;
        }
        sp.vy += 260 * dt;
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        const fade = 1 - sp.life / sp.maxLife;
        ctx.globalAlpha = fade * 0.85;
        ctx.fillStyle = `rgb(${sp.color})`;
        ctx.fillRect(sp.x, sp.y, 1.8, 1.8);
      }

      ctx.globalAlpha = 1;
      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(render);
      }
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.clearTimeout(remeasureTimer);
      window.removeEventListener("resize", createScene);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-10 size-full"
      aria-hidden="true"
    />
  );
}
