"use client";

import { useEffect, useRef } from "react";
import { cosmos } from "@/lib/cosmos-store";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { clamp, hexToRgb, lerp } from "@/lib/utils";

/**
 * STARFIELD + CURSOR BLACK HOLE
 *
 * One fixed canvas renders the whole universe's particle layer.
 *  - Intro sequence: stars scatter → collapse into the singularity → explode outward.
 *  - Cursor is a black hole: F = G·(m1·m2)/r². Particles bend toward it,
 *    accelerate with proximity, and stretch along their velocity vector.
 *  - When the cursor rests, its mass decays and space slowly stabilizes.
 *  - Particle behavior morphs with the active space phase (drift/expand/slow/vortex/quantum).
 */

type Star = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  homeX: number;
  homeY: number;
  size: number;
  twinkle: number;
  tint: number; // 0 = starlight, 1 = accent
};

const G = 1400; // gravitational constant, tuned for px-space
const BH_MASS_IDLE = 0.18;
const BH_MASS_ACTIVE = 1.0;
const MAX_SPEED = 14;

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let raf = 0;
    let stars: Star[] = [];
    let w = 0;
    let h = 0;
    let dpr = 1;
    let bhMass = 0; // current black hole mass, eases between idle/active
    let lastPointerX = -9999;
    let lastPointerY = -9999;
    let running = true;

    // intro phases (ms since mount): scatter → collapse → explode → settle
    const INTRO_COLLAPSE_AT = 600;
    const INTRO_EXPLODE_AT = 2100;
    const INTRO_DONE_AT = 2900;
    const startTime = performance.now();
    let exploded = false;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const seed = () => {
      const count = reduced ? 90 : Math.min(240, Math.floor((w * h) / 7500));
      stars = Array.from({ length: count }, () => {
        const x = Math.random() * w;
        const y = Math.random() * h;
        return {
          x,
          y,
          vx: 0,
          vy: 0,
          homeX: x,
          homeY: y,
          size: Math.random() < 0.85 ? Math.random() * 1.4 + 0.4 : Math.random() * 2.4 + 1.2,
          twinkle: Math.random() * Math.PI * 2,
          tint: Math.random() * 0.7,
        };
      });
    };

    const drawStatic = () => {
      const phase = cosmos.get().phase;
      ctx.fillStyle = phase.bgDeep;
      ctx.fillRect(0, 0, w, h);
      const [ar, ag, ab] = hexToRgb(phase.accent);
      for (const s of stars) {
        const a = 0.4 + 0.5 * Math.abs(Math.sin(s.twinkle));
        ctx.fillStyle =
          s.tint > 0.5
            ? `rgba(${ar},${ag},${ab},${a})`
            : `rgba(232,235,244,${a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const frame = (now: number) => {
      if (!running) return;
      const state = cosmos.get();
      const phase = state.phase;
      const elapsed = now - startTime;

      // ---- intro stage bookkeeping (notifies hero text reveal) ----
      if (!reduced) {
        if (elapsed > INTRO_DONE_AT && state.introStage < 2) cosmos.set({ introStage: 2 });
        else if (elapsed > INTRO_EXPLODE_AT && state.introStage < 1) cosmos.set({ introStage: 1 });
      } else if (state.introStage < 2) {
        cosmos.set({ introStage: 2 });
      }

      // ---- pointer / black hole mass dynamics ----
      const moved = Math.hypot(state.pointerX - lastPointerX, state.pointerY - lastPointerY);
      lastPointerX = state.pointerX;
      lastPointerY = state.pointerY;
      const targetMass = state.pointerActive
        ? clamp(BH_MASS_IDLE + moved * 0.045, BH_MASS_IDLE, BH_MASS_ACTIVE)
        : 0;
      // mass eases up fast, decays slowly → space stabilizes gradually after the cursor stops
      bhMass = targetMass > bhMass ? lerp(bhMass, targetMass, 0.25) : lerp(bhMass, targetMass, 0.03);
      cosmos.setSilent({ pointerSpeed: moved });

      // ---- background with phase tint ----
      ctx.fillStyle = phase.bgDeep;
      ctx.fillRect(0, 0, w, h);
      const grad = ctx.createRadialGradient(w / 2, h * 0.42, 0, w / 2, h * 0.42, Math.max(w, h) * 0.8);
      const [tr, tg, tb] = hexToRgb(phase.bgTint);
      grad.addColorStop(0, `rgba(${tr},${tg},${tb},0.55)`);
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const [ar, ag, ab] = hexToRgb(phase.accent);

      const inCollapse = !reduced && elapsed > INTRO_COLLAPSE_AT && elapsed < INTRO_EXPLODE_AT;
      const shouldExplode = !reduced && !exploded && elapsed >= INTRO_EXPLODE_AT;
      if (shouldExplode) exploded = true;

      for (const s of stars) {
        // ---------- forces ----------

        if (inCollapse) {
          // universe collapses inward toward the singularity
          const dx = cx - s.x;
          const dy = cy - s.y;
          const d = Math.hypot(dx, dy) || 1;
          const pull = clamp(800 / d, 0.02, 0.6);
          s.vx += (dx / d) * pull;
          s.vy += (dy / d) * pull;
        } else if (shouldExplode) {
          // big bang: impulse outward from center
          const dx = s.x - cx;
          const dy = s.y - cy;
          const d = Math.hypot(dx, dy) || 1;
          const kick = 9 + Math.random() * 14;
          s.vx = (dx / d) * kick;
          s.vy = (dy / d) * kick;
        } else {
          // ---- cursor black hole: F = G·(m1·m2)/r² ----
          if (bhMass > 0.01) {
            const dx = state.pointerX - s.x;
            const dy = state.pointerY - s.y;
            const r2 = dx * dx + dy * dy;
            if (r2 < 320 * 320 && r2 > 100) {
              const r = Math.sqrt(r2);
              const force = (G * bhMass * s.size) / r2; // m2 = star size
              s.vx += (dx / r) * force;
              s.vy += (dy / r) * force;
            }
          }

          // ---- phase-specific ambient behavior ----
          switch (phase.particleMode) {
            case "drift":
              s.vx += Math.sin(s.twinkle + now * 0.0003) * 0.004;
              s.vy += Math.cos(s.twinkle + now * 0.00025) * 0.004;
              break;
            case "expand": {
              const dx = s.x - cx;
              const dy = s.y - cy;
              const d = Math.hypot(dx, dy) || 1;
              s.vx += (dx / d) * 0.006;
              s.vy += (dy / d) * 0.006;
              break;
            }
            case "slow":
              s.vx *= 0.97;
              s.vy *= 0.97;
              break;
            case "vortex": {
              const dx = s.x - cx;
              const dy = s.y - cy;
              const d = Math.hypot(dx, dy) || 1;
              // tangential swirl + slight inward pull
              s.vx += (-dy / d) * 0.02 - (dx / d) * 0.003;
              s.vy += (dx / d) * 0.02 - (dy / d) * 0.003;
              break;
            }
            case "quantum":
              if (Math.random() < 0.0015) {
                s.x = Math.random() * w;
                s.y = Math.random() * h;
                s.vx = 0;
                s.vy = 0;
              }
              s.vx += (Math.random() - 0.5) * 0.05;
              s.vy += (Math.random() - 0.5) * 0.05;
              break;
          }

          // spring back home — space stabilizes when undisturbed
          s.vx += (s.homeX - s.x) * 0.0008;
          s.vy += (s.homeY - s.y) * 0.0008;
        }

        // ---------- integrate ----------
        s.vx *= 0.965; // inertia with damping
        s.vy *= 0.965;
        const speed = Math.hypot(s.vx, s.vy);
        if (speed > MAX_SPEED) {
          s.vx = (s.vx / speed) * MAX_SPEED;
          s.vy = (s.vy / speed) * MAX_SPEED;
        }
        s.x += s.vx;
        s.y += s.vy;

        // wrap collision boundaries
        if (s.x < -20) { s.x = w + 20; s.homeX = s.x; }
        if (s.x > w + 20) { s.x = -20; s.homeX = s.x; }
        if (s.y < -20) { s.y = h + 20; s.homeY = s.y; }
        if (s.y > h + 20) { s.y = -20; s.homeY = s.y; }

        s.twinkle += 0.01 + s.size * 0.002;

        // ---------- draw ----------
        const alpha = clamp(0.35 + 0.55 * Math.abs(Math.sin(s.twinkle)), 0, 1) * (0.6 + phase.glow * 0.4);
        const color =
          s.tint > 0.45
            ? `rgba(${Math.round(lerp(232, ar, s.tint))},${Math.round(lerp(235, ag, s.tint))},${Math.round(lerp(244, ab, s.tint))},${alpha})`
            : `rgba(232,235,244,${alpha})`;

        if (speed > 1.4) {
          // tidal stretching: draw as streak along velocity vector
          const stretch = clamp(speed * 1.6, 2, 26);
          ctx.strokeStyle = color;
          ctx.lineWidth = s.size;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(s.x - (s.vx / speed) * stretch, s.y - (s.vy / speed) * stretch);
          ctx.lineTo(s.x, s.y);
          ctx.stroke();
        } else {
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // ---- event-horizon glow around the cursor when feeding ----
      if (bhMass > 0.05 && state.pointerActive) {
        const r = 26 + bhMass * 36;
        const g2 = ctx.createRadialGradient(state.pointerX, state.pointerY, 0, state.pointerX, state.pointerY, r);
        g2.addColorStop(0, "rgba(0,0,0,0.9)");
        g2.addColorStop(0.55, `rgba(${ar},${ag},${ab},${0.12 * bhMass})`);
        g2.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g2;
        ctx.beginPath();
        ctx.arc(state.pointerX, state.pointerY, r, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(frame);
    };

    resize();
    window.addEventListener("resize", resize);

    const onVisibility = () => {
      running = document.visibilityState === "visible";
      if (running) raf = requestAnimationFrame(frame);
      else cancelAnimationFrame(raf);
    };
    document.addEventListener("visibilitychange", onVisibility);

    if (reduced) {
      cosmos.set({ introStage: 2 });
      drawStatic();
    } else {
      raf = requestAnimationFrame(frame);
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="fixed inset-0 z-0"
    />
  );
}
