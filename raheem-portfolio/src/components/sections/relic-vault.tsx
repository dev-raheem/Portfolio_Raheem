"use client";

import { motion } from "framer-motion";
import WarpSection from "@/components/cosmos/warp-section";
import SectionHeading from "@/components/ui/section-heading";
import { certifications } from "@/lib/universe-data";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

/**
 * CERTIFICATIONS — ancient relics.
 * Artifacts recovered from earlier epochs, hovering in stasis fields.
 * Each levitates gently and emits a slow golden pulse.
 */
export default function RelicVault() {
  const reduced = usePrefersReducedMotion();

  return (
    <WarpSection id="certifications">
      <SectionHeading index="06" title="Ancient Relics" subtitle="ARTIFACT_VAULT" />

      <div className="grid gap-8 sm:grid-cols-2">
        {certifications.map((relic, i) => {
          const Wrapper = relic.link ? "a" : "div";
          const wrapperProps = relic.link
            ? { href: relic.link, target: "_blank" as const, rel: "noopener noreferrer" }
            : {};
          return (
            <motion.article
              key={relic.id}
              initial={{ opacity: 0, y: 36, rotateX: -16 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="group relative"
              style={{ perspective: 800 }}
            >
              {/* stasis field */}
              <div
                aria-hidden
                className="absolute inset-x-8 bottom-0 h-3 rounded-[100%] opacity-50 blur-md transition-opacity group-hover:opacity-90"
                style={{ background: "var(--c-gold)" }}
              />

              <Wrapper {...wrapperProps}>
                <motion.div
                  animate={reduced ? {} : { y: [0, -8, 0] }}
                  transition={{
                    duration: 4 + i * 0.7,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.5,
                  }}
                  className="panel-cosmic relative rounded-lg border-cosmic-gold/20 p-7 text-center transition-shadow duration-500 group-hover:shadow-[0_0_50px_-12px_#FFD166]"
                >
                  <div
                    aria-hidden
                    className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-cosmic-gold/40 text-2xl text-cosmic-gold animate-flicker"
                    style={{ boxShadow: "inset 0 0 18px rgba(255,209,102,0.18), 0 0 24px -8px #FFD166" }}
                  >
                    {relic.glyph}
                  </div>

                  <p className="font-mono text-[9px] tracking-[0.35em] text-cosmic-gold/70">
                    {relic.era}
                  </p>
                  <h3 className="mt-3 font-display text-base tracking-wide text-starlight">
                    {relic.name}
                  </h3>
                  <p className="mt-2 font-body text-xs text-starlight/55">{relic.issuer}</p>

                  {relic.link && (
                    <p className="mt-3 font-mono text-[9px] tracking-[0.25em] text-cosmic-gold/50 transition-colors group-hover:text-cosmic-gold">
                      VIEW CREDENTIAL →
                    </p>
                  )}

                  {/* engraved corner runes */}
                  <span aria-hidden className="absolute left-2 top-2 h-3 w-3 border-l border-t border-cosmic-gold/30" />
                  <span aria-hidden className="absolute right-2 top-2 h-3 w-3 border-r border-t border-cosmic-gold/30" />
                  <span aria-hidden className="absolute bottom-2 left-2 h-3 w-3 border-b border-l border-cosmic-gold/30" />
                  <span aria-hidden className="absolute bottom-2 right-2 h-3 w-3 border-b border-r border-cosmic-gold/30" />
                </motion.div>
              </Wrapper>
            </motion.article>
          );
        })}
      </div>
    </WarpSection>
  );
}
