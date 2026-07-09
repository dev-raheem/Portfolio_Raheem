"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { cosmos, phaseForProgress } from "@/lib/cosmos-store";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { hexToRgb, lerp } from "@/lib/utils";

/**
 * COSMOS ENGINE — the invisible machinery.
 *  - Lenis smooth scroll (inertial, weightless travel)
 *  - Pointer tracking for the black-hole cursor
 *  - SPACE-PHASE THEME ENGINE: as scroll progress crosses phase boundaries,
 *    CSS variables (--c-accent, --glow-intensity, --bg-deep, ...) are eased
 *    toward the new phase's values every frame, so the whole UI drifts
 *    between Birth Nebula → Solar Expansion → Dark Matter → Event Horizon → Quantum Void.
 */
export default function CosmosEngine() {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const root = document.documentElement;

    // ---- current eased theme values ----
    const current = {
      accent: hexToRgb(cosmos.get().phase.accent),
      bgDeep: hexToRgb(cosmos.get().phase.bgDeep),
      bgTint: hexToRgb(cosmos.get().phase.bgTint),
      glow: cosmos.get().phase.glow,
    };

    let lenis: Lenis | null = null;
    if (!reduced) {
      lenis = new Lenis({
        lerp: 0.09,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
      });
    }

    let raf = 0;
    let lastScroll = 0;

    const onPointerMove = (e: PointerEvent) => {
      cosmos.setSilent({
        pointerX: e.clientX,
        pointerY: e.clientY,
        pointerActive: true,
      });
    };
    const onPointerLeave = () => cosmos.setSilent({ pointerActive: false });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    const tick = (time: number) => {
      lenis?.raf(time);

      // ---- scroll progress ----
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      const velocity = window.scrollY - lastScroll;
      lastScroll = window.scrollY;

      const phase = phaseForProgress(progress);
      const prev = cosmos.get();
      if (phase.id !== prev.phase.id) {
        cosmos.set({ phase, scrollProgress: progress, scrollVelocity: velocity });
      } else {
        cosmos.setSilent({ scrollProgress: progress, scrollVelocity: velocity });
      }

      // ---- ease theme toward phase targets ----
      const t = reduced ? 1 : 0.04;
      const target = {
        accent: hexToRgb(phase.accent),
        bgDeep: hexToRgb(phase.bgDeep),
        bgTint: hexToRgb(phase.bgTint),
        glow: phase.glow,
      };
      for (let i = 0; i < 3; i++) {
        current.accent[i] = lerp(current.accent[i], target.accent[i], t);
        current.bgDeep[i] = lerp(current.bgDeep[i], target.bgDeep[i], t);
        current.bgTint[i] = lerp(current.bgTint[i], target.bgTint[i], t);
      }
      current.glow = lerp(current.glow, target.glow, t);

      const [r, g, b] = current.accent.map(Math.round);
      root.style.setProperty("--c-accent", `rgb(${r},${g},${b})`);
      root.style.setProperty("--c-accent-soft", `rgba(${r},${g},${b},0.18)`);
      root.style.setProperty(
        "--bg-deep",
        `rgb(${current.bgDeep.map(Math.round).join(",")})`
      );
      root.style.setProperty(
        "--bg-tint",
        `rgb(${current.bgTint.map(Math.round).join(",")})`
      );
      root.style.setProperty("--glow-intensity", current.glow.toFixed(3));

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reduced]);

  return null;
}
