"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import WarpSection from "@/components/cosmos/warp-section";
import SectionHeading from "@/components/ui/section-heading";
import { skillStars, type SkillStar } from "@/lib/universe-data";
import { useIsCoarsePointer, usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

/**
 * SKILL CONSTELLATION NETWORK
 * Skills are stars on a celestial map. Hover (or tap) a star and its
 * constellation ignites: connected stars pulse, the linking paths draw
 * themselves like neural pathways lighting up.
 */

type Edge = { a: SkillStar; b: SkillStar; key: string };

function buildEdges(): Edge[] {
  const seen = new Set<string>();
  const byId = new Map(skillStars.map((s) => [s.id, s]));
  const edges: Edge[] = [];
  for (const star of skillStars) {
    for (const linkId of star.links) {
      const other = byId.get(linkId);
      if (!other) continue;
      const key = [star.id, linkId].sort().join("--");
      if (seen.has(key)) continue;
      seen.add(key);
      edges.push({ a: star, b: other, key });
    }
  }
  return edges;
}

const GROUP_LABELS: Record<SkillStar["group"], string> = {
  core: "CORE SEQUENCE",
  frontend: "FRONTEND CLUSTER",
  backend: "BACKEND CLUSTER",
  tools: "OUTER INSTRUMENTS",
};

export default function SkillConstellation() {
  const [active, setActive] = useState<string | null>(null);
  const edges = useMemo(buildEdges, []);
  const reduced = usePrefersReducedMotion();
  const isTouch = useIsCoarsePointer();

  const activeStar = skillStars.find((s) => s.id === active) ?? null;
  const litIds = useMemo(() => {
    if (!activeStar) return new Set<string>();
    return new Set([activeStar.id, ...activeStar.links]);
  }, [activeStar]);

  const isEdgeLit = (e: Edge) =>
    activeStar !== null &&
    (e.a.id === activeStar.id || e.b.id === activeStar.id);

  return (
    <WarpSection id="skills">
      <SectionHeading index="03" title="The Constellation" subtitle="STELLAR_CARTOGRAPHY" />

      <p className="mb-10 max-w-xl font-body text-sm text-starlight/55">
        Every technology is a star. Touch one and watch its neural pathways
        ignite across the network.
      </p>

      <div
        className="panel-cosmic relative w-full overflow-hidden rounded-xl"
        style={{ aspectRatio: isTouch ? "4 / 5" : "16 / 11" }}
        onMouseLeave={() => setActive(null)}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("button") === null) setActive(null);
        }}
        role="img"
        aria-label={`Skill constellation: ${skillStars.map((s) => s.label).join(", ")}`}
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          {/* constellation paths */}
          {edges.map((e) => {
            const lit = isEdgeLit(e);
            const dim = activeStar !== null && !lit;
            return (
              <motion.line
                key={e.key}
                x1={e.a.x}
                y1={e.a.y}
                x2={e.b.x}
                y2={e.b.y}
                stroke={lit ? "var(--c-pulsar)" : "var(--c-starlight)"}
                strokeWidth={lit ? 0.35 : 0.12}
                vectorEffect="non-scaling-stroke"
                initial={false}
                animate={{ opacity: lit ? 0.9 : dim ? 0.04 : 0.14 }}
                transition={{ duration: 0.35 }}
                style={lit ? { filter: "drop-shadow(0 0 3px var(--c-pulsar))" } : undefined}
              />
            );
          })}
        </svg>

        {/* star nodes */}
        {skillStars.map((star) => {
          const lit = litIds.has(star.id);
          const isCore = active === star.id;
          const dim = activeStar !== null && !lit;
          return (
            <button
              key={star.id}
              onMouseEnter={() => !isTouch && setActive(star.id)}
              onFocus={() => setActive(star.id)}
              onClick={() => setActive(isCore ? null : star.id)}
              className="group absolute -translate-x-1/2 -translate-y-1/2 outline-none flex items-center justify-center"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                minWidth: isTouch ? 44 : undefined,
                minHeight: isTouch ? 44 : undefined,
              }}
              aria-label={`${star.label} — connects to ${star.links.join(", ")}`}
            >
              <motion.span
                aria-hidden
                className="block rounded-full"
                initial={false}
                animate={{
                  scale: isCore ? 1.9 : lit ? 1.45 : 1,
                  opacity: dim ? 0.25 : 1,
                }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 300, damping: 18 }
                }
                style={{
                  width: 6 + star.magnitude * 3,
                  height: 6 + star.magnitude * 3,
                  background: lit ? "var(--c-pulsar)" : "var(--c-starlight)",
                  boxShadow: lit
                    ? "0 0 14px var(--c-pulsar), 0 0 34px var(--c-accent)"
                    : "0 0 8px rgba(232,235,244,0.45)",
                }}
              />
              {/* pulse ring on lit stars */}
              {lit && !reduced && (
                <motion.span
                  aria-hidden
                  className="absolute left-1/2 top-1/2 block rounded-full border"
                  style={{
                    width: 6 + star.magnitude * 3,
                    height: 6 + star.magnitude * 3,
                    borderColor: "var(--c-pulsar)",
                    x: "-50%",
                    y: "-50%",
                  }}
                  initial={{ scale: 1, opacity: 0.8 }}
                  animate={{ scale: 3.2, opacity: 0 }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
                />
              )}
              <span
                className={`pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] tracking-[0.2em] transition-all duration-300 md:text-[10px] ${
                  lit
                    ? "text-starlight"
                    : dim
                      ? "text-starlight/15"
                      : "text-starlight/45"
                }`}
                style={lit ? { textShadow: "0 0 10px var(--c-accent)" } : undefined}
              >
                {star.label}
              </span>
            </button>
          );
        })}

        {/* readout panel */}
        <div className="pointer-events-none absolute bottom-3 left-3 font-mono text-[9px] leading-relaxed tracking-[0.2em] text-starlight/40 md:bottom-5 md:left-5 md:text-[10px]">
          {activeStar ? (
            <>
              <span style={{ color: "var(--c-pulsar)" }}>★ {activeStar.label.toUpperCase()}</span>
              <br />
              {GROUP_LABELS[activeStar.group]}
              <br />
              LINKED: {activeStar.links.length} NODES
            </>
          ) : (
            <>
              {skillStars.length} STARS CHARTED
              <br />
              {isTouch ? "TAP TO TRACE PATHWAYS" : "HOVER TO TRACE PATHWAYS"}
            </>
          )}
        </div>
      </div>
    </WarpSection>
  );
}
