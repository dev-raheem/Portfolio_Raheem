"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import WarpSection from "@/components/cosmos/warp-section";
import SectionHeading from "@/components/ui/section-heading";
import { identity } from "@/lib/universe-data";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

/**
 * ABOUT — planet of origin.
 * A slowly rotating planet (pure CSS gradients + ring) orbits beside
 * the origin story. The planet drifts on parallax with scroll.
 */
export default function About() {
  const reduced = usePrefersReducedMotion();

  return (
    <WarpSection id="about">
      <SectionHeading index="01" title="Planet of Origin" subtitle="ORIGIN_COORDINATES" />

      <div className="grid items-center gap-14 lg:grid-cols-[1fr_minmax(280px,420px)]">
        <div className="space-y-6">
          {identity.about.map((paragraph, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="font-body text-base leading-relaxed text-starlight/75 md:text-lg"
            >
              {paragraph}
            </motion.p>
          ))}

        </div>

        {/* The home planet */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-64 md:w-80"
          aria-hidden
        >
          {/* orbit ring */}
          <div
            className={`absolute inset-[-14%] rounded-full border border-starlight/10 ${reduced ? "" : "animate-orbit-ring"}`}
            style={{ transform: "rotateX(70deg)" }}
          >
            <span
              className="absolute -top-1 left-1/2 h-2 w-2 rounded-full"
              style={{ background: "var(--c-pulsar)", boxShadow: "0 0 10px var(--c-pulsar)" }}
            />
          </div>

          {/* planet body — photo */}
          <div
            className="absolute inset-0 overflow-hidden rounded-full"
            style={{
              boxShadow:
                "inset -24px -18px 60px rgba(0,0,0,0.6), 0 0 calc(80px * var(--glow-intensity)) -20px var(--c-accent)",
            }}
          >
            <Image
              src="/raheem.png"
              alt="Raheem Khan"
              fill
              sizes="(max-width: 768px) 256px, 320px"
              className="object-cover"
              style={{ objectPosition: "42% 8%" }}
              priority
            />
          </div>
          {/* atmosphere shimmer overlay */}
          <div
            className="absolute inset-0 rounded-full opacity-30 mix-blend-screen pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 70% 65%, transparent 55%, var(--c-pulsar) 100%)",
            }}
          />
          {/* subtle vignette border */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              boxShadow: "inset 0 0 40px rgba(0,0,0,0.5)",
            }}
          />

          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap text-center font-mono text-[10px] tracking-[0.35em] text-starlight/40">
            {identity.location.toUpperCase()} · SECTOR 7G
          </div>
        </motion.div>
      </div>
    </WarpSection>
  );
}
