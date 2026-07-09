"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useWarpSection } from "@/hooks/use-warp-section";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

/**
 * SCROLL WARP ENGINE wrapper — every section emerges from z-depth
 * (scaled down, blurred, dim) as the viewer travels toward it,
 * comes into focus, then drifts past the camera.
 */
export default function WarpSection({
  id,
  children,
  className,
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  const { ref, scale, opacity, filter, z } = useWarpSection();
  const reduced = usePrefersReducedMotion();

  return (
    <section
      id={id}
      ref={ref}
      className={cn("relative py-16 md:py-28 lg:py-40", className)}
      style={{ perspective: "1200px" }}
    >
      <motion.div
        style={
          reduced
            ? undefined
            : { scale, opacity, filter, z, transformStyle: "preserve-3d" }
        }
        className="mx-auto w-full max-w-6xl px-5 md:px-8"
      >
        {children}
      </motion.div>
    </section>
  );
}
