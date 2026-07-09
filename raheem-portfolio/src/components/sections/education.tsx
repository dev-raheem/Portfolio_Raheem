"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import WarpSection from "@/components/cosmos/warp-section";
import SectionHeading from "@/components/ui/section-heading";
import { education } from "@/lib/universe-data";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

/**
 * EDUCATION — ancient archives of knowledge.
 * Each institution is a data vault orbiting a holographic book glyph.
 * Entries materialize one by one as the traveller approaches.
 */
export default function Education() {
  const reduced = usePrefersReducedMotion();

  return (
    <WarpSection id="education">
      <SectionHeading
        index="02"
        title="Knowledge Archives"
        subtitle="TRAINING_GROUNDS"
      />

      <div className="relative">
        {/* vertical connector beam */}
        <div
          aria-hidden
          className="beam-of-light absolute left-6 top-0 h-full w-px -translate-x-1/2 md:left-8"
        />

        <div className="flex flex-col gap-10">
          {education.map((edu, i) => (
            <motion.div
              key={edu.institution + edu.program}
              initial={{ opacity: 0, x: -28, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.8,
                delay: i * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative pl-16 md:pl-20"
            >
              {/* node on the beam */}
              <div className="absolute left-6 top-4 -translate-x-1/2 md:left-8">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 20,
                    delay: i * 0.15,
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-starlight/20"
                  style={{
                    background:
                      "radial-gradient(circle, var(--c-accent-soft) 0%, var(--c-void) 80%)",
                    boxShadow:
                      "0 0 18px -4px var(--c-accent), inset 0 0 10px rgba(232,235,244,0.05)",
                  }}
                >
                  <GraduationCap
                    size={16}
                    style={{ color: "var(--c-accent)" }}
                    aria-hidden
                  />
                </motion.div>

                {/* pulse ring */}
                {!reduced && (
                  <motion.span
                    aria-hidden
                    className="absolute left-1/2 top-1/2 block h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border"
                    style={{ borderColor: "var(--c-accent)" }}
                    initial={{ scale: 1, opacity: 0.6 }}
                    animate={{ scale: 2.6, opacity: 0 }}
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      ease: "easeOut",
                      delay: i * 0.7,
                    }}
                  />
                )}
              </div>

              {/* content card */}
              <article className="panel-cosmic rounded-lg p-6 transition-shadow duration-500 hover:shadow-[0_0_40px_-10px_var(--c-accent)]">
                <h3 className="font-display text-base tracking-wide text-starlight md:text-lg">
                  {edu.institution}
                </h3>
                <p
                  className="mt-1.5 font-body text-sm md:text-base"
                  style={{ color: "var(--c-accent)" }}
                >
                  {edu.program}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[10px] tracking-[0.25em] text-starlight/45">
                  <span>{edu.period}</span>
                  <span>{edu.location}</span>
                </div>
              </article>
            </motion.div>
          ))}
        </div>
      </div>
    </WarpSection>
  );
}
