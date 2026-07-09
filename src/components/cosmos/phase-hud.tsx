"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCosmos } from "@/hooks/use-cosmos";
import { sections } from "@/lib/universe-data";

/**
 * Mission HUD: current space phase + section waypoints.
 * Fixed on the right edge like a spacecraft instrument cluster.
 */
export default function PhaseHud() {
  const phase = useCosmos((s) => s.phase);
  const intro = useCosmos((s) => s.introStage);

  if (intro < 2) return null;

  return (
    <motion.aside
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 0.4 }}
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-6 lg:flex"
      aria-label="Section navigation"
    >
      <div className="text-right font-mono text-[10px] tracking-[0.3em] text-starlight/40">
        <span className="block">SPACE PHASE</span>
        <AnimatePresence mode="wait">
          <motion.span
            key={phase.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.5 }}
            className="mt-1 block text-glow"
            style={{ color: "var(--c-accent)" }}
          >
            {phase.name}
          </motion.span>
        </AnimatePresence>
      </div>

      <nav className="flex flex-col items-end gap-3">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="group flex items-center gap-2 font-mono text-[9px] tracking-[0.25em] text-starlight/30 transition-colors hover:text-starlight"
          >
            <span className="opacity-0 transition-opacity group-hover:opacity-100">
              {s.label}
            </span>
            <span
              className="h-1.5 w-1.5 rounded-full bg-starlight/30 transition-all group-hover:scale-150"
              style={{ boxShadow: "0 0 6px var(--c-accent)" }}
            />
          </a>
        ))}
      </nav>
    </motion.aside>
  );
}
