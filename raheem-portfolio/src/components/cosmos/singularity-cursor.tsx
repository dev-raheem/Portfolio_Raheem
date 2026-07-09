"use client";

import { useEffect, useRef } from "react";
import { cosmos } from "@/lib/cosmos-store";
import { useIsCoarsePointer, usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { clamp, lerp } from "@/lib/utils";

/**
 * The visible singularity: a dark core with an accretion ring that
 * dilates with cursor velocity and contracts to stillness when space stabilizes.
 */
export default function SingularityCursor() {
  const coreRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const coarse = useIsCoarsePointer();
  const reduced = usePrefersReducedMotion();
  const disabled = coarse || reduced;

  useEffect(() => {
    if (disabled) return;
    const core = coreRef.current;
    const ring = ringRef.current;
    if (!core || !ring) return;

    let raf = 0;
    let rx = -100;
    let ry = -100;
    let ringScale = 1;

    const tick = () => {
      const { pointerX, pointerY, pointerSpeed, pointerActive } = cosmos.get();

      core.style.transform = `translate3d(${pointerX - 3}px, ${pointerY - 3}px, 0)`;
      core.style.opacity = pointerActive ? "1" : "0";

      rx = lerp(rx, pointerX, 0.16);
      ry = lerp(ry, pointerY, 0.16);
      const targetScale = 1 + clamp(pointerSpeed * 0.02, 0, 1.4);
      ringScale = lerp(ringScale, targetScale, 0.12);
      ring.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0) scale(${ringScale.toFixed(3)})`;
      ring.style.opacity = pointerActive ? "1" : "0";

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [disabled]);

  if (disabled) return null;

  return (
    <>
      <div
        ref={coreRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 rounded-full bg-pulsar opacity-0"
        style={{ boxShadow: "0 0 8px var(--c-pulsar)" }}
      />
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] h-9 w-9 rounded-full opacity-0"
        style={{
          border: "1px solid var(--c-accent)",
          boxShadow: "0 0 16px -4px var(--c-accent), inset 0 0 12px -6px var(--c-accent)",
        }}
      />
    </>
  );
}
