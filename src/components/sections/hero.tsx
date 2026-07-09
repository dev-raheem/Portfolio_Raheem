"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, GraduationCap } from "lucide-react";
import { education, identity } from "@/lib/universe-data";
import { useTypingLoop } from "@/hooks/use-typing-loop";
import { useCosmos } from "@/hooks/use-cosmos";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * HERO — birth of a universe.
 * The starfield (behind) collapses inward then explodes; once the explosion
 * fires (introStage >= 1) the name materializes letter by letter from the blast.
 * The whole hero recedes into depth as you begin to travel (scroll warp).
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const introStage = useCosmos((s) => s.introStage);
  const typed = useTypingLoop(identity.typingLoop);
  const reduced = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const blur = useTransform(scrollYProgress, [0, 1], [0, 8]);
  const filter = useTransform(blur, (b) => `blur(${b.toFixed(1)}px)`);

  const revealed = introStage >= 1;
  const name = identity.name;

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5"
    >
      <motion.div
        style={reduced ? undefined : { scale, opacity, filter }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        {/* singularity halo behind the name */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60"
          style={{
            background:
              "radial-gradient(circle, var(--c-accent-soft) 0%, transparent 60%)",
            filter: "blur(20px)",
          }}
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={revealed ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.9 }}
          className="mb-6 font-mono text-[10px] tracking-[0.5em] text-starlight/50 md:text-xs"
        >
          SINGULARITY DETECTED · {identity.location.toUpperCase()}
        </motion.p>

        <h1
          className="font-display text-[11vw] font-black uppercase leading-none tracking-tight text-starlight sm:text-7xl md:text-8xl"
          aria-label={name}
        >
          {name.split("").map((char, i) => (
            <motion.span
              key={i}
              aria-hidden
              className="inline-block text-glow"
              initial={{ opacity: 0, scale: 3, y: -40, filter: "blur(12px)" }}
              animate={
                revealed
                  ? { opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }
                  : {}
              }
              transition={{
                duration: 0.9,
                delay: 0.1 + i * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={revealed ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1 }}
          className="mt-5 font-body text-sm tracking-[0.3em] text-starlight/70 md:text-base"
        >
          {identity.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={revealed ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.3 }}
          className="mt-4 flex h-7 items-center font-mono text-sm md:text-base"
          style={{ color: "var(--c-pulsar)" }}
        >
          <span className="mr-2 text-starlight/40">&gt;</span>
          <span className="terminal-caret">{typed}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={revealed ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button onClick={() => scrollTo("projects")}>View My Work</Button>
          <Button variant="ghost" onClick={() => scrollTo("contact")}>
            Contact Me
          </Button>
          <a
            href={identity.links.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "gold" }))}
          >
            Classic Portfolio
            <ExternalLink size={14} aria-hidden />
          </a>
        </motion.div>

        {/* education highlights right on the hero */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={revealed ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 2 }}
          className="mt-8 flex flex-wrap justify-center gap-3 text-left"
          aria-label="Education highlights"
        >
          {education.map((edu) => (
            <div
              key={edu.program}
              className="panel-cosmic flex items-center gap-3 rounded-full border border-starlight/10 px-4 py-2.5"
            >
              <span
                className="flex h-8 w-8 items-center justify-center rounded-full border border-starlight/15"
                style={{ color: "var(--c-accent)" }}
                aria-hidden
              >
                <GraduationCap size={16} />
              </span>
              <div className="text-left">
                <p className="font-mono text-[10px] tracking-[0.28em] text-starlight/50">
                  {edu.period}
                </p>
                <p className="font-body text-sm text-starlight">
                  {edu.program}
                </p>
                <p className="font-mono text-[10px] tracking-[0.25em] text-starlight/40">
                  {edu.institution}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* descend indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={revealed ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 2.2 }}
        onClick={() => scrollTo("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[0.4em] text-starlight/40 transition-colors hover:text-starlight"
        aria-label="Scroll to about section"
      >
        <span className="mb-2 block">DESCEND</span>
        <motion.span
          aria-hidden
          animate={reduced ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto block h-8 w-px"
          style={{ background: "linear-gradient(to bottom, var(--c-accent), transparent)" }}
        />
      </motion.button>
    </section>
  );
}
