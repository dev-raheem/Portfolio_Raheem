"use client";

import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import WarpSection from "@/components/cosmos/warp-section";
import SectionHeading from "@/components/ui/section-heading";
import { experience, type SupernovaNode } from "@/lib/universe-data";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { rgba } from "@/lib/utils";

/**
 * TIMELINE SUPERNOVA
 * A vertical beam of light. Each company is a star that detonates as it
 * enters the viewport: the core flashes, debris particles blast outward
 * (GSAP for precise explosion physics), then the data shell condenses.
 */

const PARTICLES_PER_BURST = 16;

function SupernovaEntry({ node, index }: { node: SupernovaNode; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const burstRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-25% 0px -25% 0px" });
  const reduced = usePrefersReducedMotion();
  const detonated = useRef(false);

  // explosion: particles get a radial impulse with exponential decay
  useEffect(() => {
    if (!inView || reduced || detonated.current || !burstRef.current) return;
    detonated.current = true;

    const particles = burstRef.current.children;
    gsap.fromTo(
      particles,
      { x: 0, y: 0, opacity: 1, scale: 1 },
      {
        x: (i) => Math.cos((i / PARTICLES_PER_BURST) * Math.PI * 2 + index) * gsap.utils.random(46, 130),
        y: (i) => Math.sin((i / PARTICLES_PER_BURST) * Math.PI * 2 + index) * gsap.utils.random(46, 130),
        opacity: 0,
        scale: 0.2,
        duration: 1.15,
        ease: "expo.out",
        stagger: 0.012,
      }
    );
  }, [inView, reduced, index]);

  const left = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`relative flex w-full ${left ? "md:justify-start" : "md:justify-end"} justify-start`}
    >
      {/* supernova core on the beam */}
      <div className="absolute left-4 top-2 z-10 -translate-x-1/2 md:left-1/2">
        <motion.span
          className="block h-4 w-4 rounded-full"
          initial={{ scale: 0 }}
          animate={inView ? { scale: [0, 2.6, 1] } : {}}
          transition={{ duration: 0.7, times: [0, 0.4, 1], ease: "easeOut" }}
          style={{
            background: node.hue,
            boxShadow: `0 0 18px ${node.hue}, 0 0 50px ${rgba(node.hue, 0.5)}`,
          }}
        />
        {/* shockwave ring */}
        {!reduced && (
          <motion.span
            aria-hidden
            className="absolute left-1/2 top-1/2 block h-4 w-4 rounded-full border"
            style={{ borderColor: node.hue, x: "-50%", y: "-50%" }}
            initial={{ scale: 1, opacity: 0 }}
            animate={inView ? { scale: 9, opacity: [0, 0.7, 0] } : {}}
            transition={{ duration: 1.3, ease: "easeOut", delay: 0.1 }}
          />
        )}
        {/* debris field */}
        <div ref={burstRef} aria-hidden className="absolute left-1/2 top-1/2">
          {Array.from({ length: PARTICLES_PER_BURST }).map((_, i) => (
            <span
              key={i}
              className="absolute h-1 w-1 rounded-full opacity-0"
              style={{ background: i % 3 === 0 ? "#E8EBF4" : node.hue }}
            />
          ))}
        </div>
      </div>

      {/* data shell */}
      <motion.article
        initial={{ opacity: 0, scale: 0.85, y: 24 }}
        animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className={`panel-cosmic ml-12 w-full rounded-lg p-6 md:ml-0 md:w-[calc(50%-3.5rem)] md:p-7`}
        style={{ borderColor: rgba(node.hue, 0.25) }}
      >
        <p className="font-mono text-[9px] tracking-[0.3em]" style={{ color: node.hue }}>
          {node.classification}
        </p>
        <h3 className="mt-2 font-display text-xl tracking-wide text-starlight">
          {node.company}
        </h3>
        <p className="mt-1 font-body text-sm text-starlight/60">
          {node.role} · <span className="font-mono text-xs">{node.period}</span>
        </p>
        <ul className="mt-4 space-y-2.5">
          {node.points.map((point, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: left ? -12 : 12 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.55 + i * 0.12 }}
              className="flex gap-3 font-body text-sm leading-relaxed text-starlight/70"
            >
              <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ background: node.hue }} />
              {point}
            </motion.li>
          ))}
        </ul>
      </motion.article>
    </div>
  );
}

export default function TimelineSupernova() {
  return (
    <WarpSection id="experience">
      <SectionHeading index="04" title="Stellar Timeline" subtitle="SUPERNOVA_RECORD" />

      <div className="relative">
        {/* the beam of light */}
        <div
          aria-hidden
          className="beam-of-light absolute left-4 top-0 h-full w-px -translate-x-1/2 md:left-1/2"
        />
        <div className="flex flex-col gap-20 py-6 md:gap-28">
          {experience.map((node, i) => (
            <SupernovaEntry key={node.id} node={node} index={i} />
          ))}
        </div>
      </div>
    </WarpSection>
  );
}
