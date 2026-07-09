"use client";

import { useRef } from "react";
import { useScroll, useTransform, type MotionValue } from "framer-motion";

/**
 * SCROLL WARP ENGINE — sections don't slide, they emerge from z-depth.
 * Returns motion values describing the section's journey from deep space
 * (small, blurred, dim) into focus, then past the camera.
 */
export function useWarpSection() {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // approach: 0 → 0.35 emerging from depth | 0.35 → 0.65 in focus | 0.65 → 1 passing by
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.65, 1], [0.82, 1, 1, 1.06]);
  const opacity = useTransform(scrollYProgress, [0, 0.22, 0.7, 1], [0, 1, 1, 0.15]);
  const blur = useTransform(scrollYProgress, [0, 0.25, 0.7, 1], [10, 0, 0, 6]);
  const z = useTransform(scrollYProgress, [0, 0.3, 1], [-400, 0, 120]);
  const filter = useTransform(blur, (b) => `blur(${b.toFixed(1)}px)`);

  return { ref, scrollYProgress, scale, opacity, filter, z };
}

export type WarpValues = {
  scrollYProgress: MotionValue<number>;
  scale: MotionValue<number>;
  opacity: MotionValue<number>;
  filter: MotionValue<string>;
  z: MotionValue<number>;
};
