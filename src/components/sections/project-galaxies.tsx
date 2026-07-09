"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import WarpSection from "@/components/cosmos/warp-section";
import SectionHeading from "@/components/ui/section-heading";
import { projects, type ProjectGalaxy } from "@/lib/universe-data";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { rgba } from "@/lib/utils";

/**
 * PROJECT GALAXY CLUSTERS
 * Each project is a rotating spiral galaxy. Cards tilt in 3D toward the
 * cursor; the pointer position drives a gravitational-lensing highlight
 * (--lens-x/--lens-y radial distortion). Hover collapses the galaxy into a
 * gravity well that reveals stack, links, and architecture notes.
 */

function GalaxyCard({ project }: { project: ProjectGalaxy }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const reduced = usePrefersReducedMotion();

  const onPointerMove = (e: React.PointerEvent) => {
    const card = cardRef.current;
    if (!card || reduced) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    card.style.setProperty("--lens-x", `${(px * 100).toFixed(1)}%`);
    card.style.setProperty("--lens-y", `${(py * 100).toFixed(1)}%`);
    setTilt({ rx: (0.5 - py) * 10, ry: (px - 0.5) * 12 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
    >
      <div
        ref={cardRef}
        onPointerMove={onPointerMove}
        onPointerEnter={() => setOpen(true)}
        onPointerLeave={() => {
          setOpen(false);
          setTilt({ rx: 0, ry: 0 });
        }}
        onClick={() => setOpen((o) => !o)}
        className="panel-cosmic lens-ring group relative cursor-pointer overflow-hidden rounded-xl transition-transform duration-200 ease-out"
        style={{
          transform: reduced
            ? undefined
            : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* ---- the spinning galaxy ---- */}
        <div className="relative flex h-56 items-center justify-center overflow-hidden md:h-64">
          <motion.div
            aria-hidden
            className="relative h-44 w-44 md:h-52 md:w-52"
            animate={
              reduced
                ? {}
                : { rotate: 360, scale: open ? 0.7 : 1, opacity: open ? 0.45 : 1 }
            }
            transition={{
              rotate: { duration: open ? 9 : 30, repeat: Infinity, ease: "linear" },
              scale: { duration: 0.6 },
              opacity: { duration: 0.6 },
            }}
          >
            {/* spiral arms */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: `conic-gradient(from 0deg, transparent 0%, ${rgba(project.hue, 0.5)} 12%, transparent 28%, ${rgba(project.hue, 0.35)} 46%, transparent 62%, ${rgba(project.hue, 0.5)} 78%, transparent 95%)`,
                filter: "blur(6px)",
              }}
            />
            <div
              className="absolute inset-[12%] rounded-full"
              style={{
                background: `conic-gradient(from 120deg, transparent 0%, ${rgba("#E8EBF4", 0.3)} 18%, transparent 40%, ${rgba("#E8EBF4", 0.22)} 65%, transparent 90%)`,
                filter: "blur(4px)",
              }}
            />
            {/* galactic core */}
            <div
              className="absolute inset-[38%] rounded-full"
              style={{
                background: `radial-gradient(circle, #fff 0%, ${project.hue} 45%, transparent 75%)`,
                boxShadow: `0 0 40px ${rgba(project.hue, 0.8)}`,
              }}
            />
          </motion.div>

          {/* designation plate */}
          <div className="absolute left-4 top-4 font-mono text-[9px] tracking-[0.3em] text-starlight/40">
            {project.designation}
          </div>

          {/* gravity-well overlay */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, scale: 1.15 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex flex-col justify-end p-5"
                style={{
                  background:
                    "radial-gradient(circle at 50% 30%, rgba(4,5,13,0.25) 0%, rgba(4,5,13,0.92) 75%)",
                }}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.3em]" style={{ color: project.hue }}>
                  GRAVITY WELL // ARCHITECTURE
                </p>
                <p className="mt-2 font-body text-xs leading-relaxed text-starlight/80 md:text-sm">
                  {project.architecture}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ---- data band ---- */}
        <div className="border-t border-starlight/10 p-6">
          <h3 className="font-display text-lg tracking-wide text-starlight md:text-xl">
            {project.name}
          </h3>
          <p className="mt-2 font-body text-sm leading-relaxed text-starlight/65">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-starlight/15 px-3 py-1 font-mono text-[9px] tracking-[0.15em] text-starlight/60 transition-colors group-hover:border-[var(--c-accent)]/40"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-5 font-mono text-[10px] tracking-[0.2em]">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 text-starlight/60 transition-colors hover:text-pulsar"
            >
              <Github size={13} aria-hidden /> SOURCE
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 text-starlight/60 transition-colors hover:text-pulsar"
            >
              <ExternalLink size={13} aria-hidden /> LIVE SIGNAL
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectGalaxies() {
  return (
    <WarpSection id="projects">
      <SectionHeading index="05" title="Spiral Galaxies" subtitle="DEEP_FIELD_SURVEY" />
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <GalaxyCard key={project.id} project={project} />
        ))}
      </div>
    </WarpSection>
  );
}
