"use client";

import { motion, useScroll, useTransform } from "framer-motion";

/** Thin track on the right edge with a red thumb that follows page progress. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const top = useTransform(scrollYProgress, [0, 1], ["0%", "92%"]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed bottom-4 right-1.5 top-[92px] z-40 hidden w-[3px] rounded-full bg-ink/5 md:block"
    >
      <motion.div
        className="absolute left-0 h-[8%] w-full rounded-full bg-red"
        style={{ top }}
      />
    </div>
  );
}
