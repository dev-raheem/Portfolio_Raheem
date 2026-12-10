"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ExternalLink, Github, Linkedin, UserRound } from "lucide-react";
import { useRef } from "react";
import { about, identity } from "@/lib/content";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { ramp } from "@/lib/utils";
import { HireButton, ResumeButton } from "./header";
import { container, SectionLabel } from "./ui";

/** Split "a [b c] d" into words, marking the bracketed ones as highlighted. */
function tokenize(text: string) {
  const out: { word: string; hot: boolean }[] = [];
  let hot = false;
  for (const raw of text.split(" ")) {
    let w = raw;
    if (w.startsWith("[")) {
      hot = true;
      w = w.slice(1);
    }
    const closes = w.endsWith("]") || w.includes("]");
    w = w.replace("]", "");
    out.push({ word: w, hot });
    if (closes) hot = false;
  }
  return out;
}

function Word({
  word,
  hot,
  range,
  progress,
}: {
  word: string;
  hot: boolean;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, ramp(range[0], range[1], 0.18, 1));
  return (
    <>
      <motion.span style={{ opacity }} className={hot ? "text-red" : undefined}>
        {word}
      </motion.span>{" "}
    </>
  );
}

export const pillLink =
  "inline-flex items-center gap-2 rounded-full border border-ink/25 px-5 py-3 font-medium transition-colors hover:border-ink hover:bg-ink hover:text-paper";

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = tokenize(about.statement);

  return (
    <section id="about" className="relative z-10 bg-paper py-24 md:py-40">
      <div className={container}>
        <SectionLabel icon={UserRound}>About me</SectionLabel>
        <p
          ref={ref}
          className="max-w-[1300px] text-[8.5vw] font-medium leading-[1.08] tracking-[-0.02em] sm:text-[6vw] lg:text-[66px]"
        >
          {reduced
            ? words.map((w, i) => (
                <span key={i} className={w.hot ? "text-red" : undefined}>
                  {w.word}{" "}
                </span>
              ))
            : words.map((w, i) => (
                <Word
                  key={i}
                  word={w.word}
                  hot={w.hot}
                  progress={scrollYProgress}
                  range={[i / words.length, (i + 1) / words.length]}
                />
              ))}
        </p>

        <div className="mt-14 grid gap-8 text-lg leading-relaxed text-muted md:mt-20 md:grid-cols-2 md:gap-16">
          {about.columns.map((c) => (
            <p key={c.slice(0, 20)}>{c}</p>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <HireButton />
          <ResumeButton label="Download resume" />
          <a href={identity.links.github} target="_blank" rel="noopener noreferrer" className={pillLink}>
            <Github size={17} aria-hidden /> GitHub
          </a>
          <a href={identity.links.linkedin} target="_blank" rel="noopener noreferrer" className={pillLink}>
            <Linkedin size={17} aria-hidden /> LinkedIn
          </a>
          <a href={identity.links.studio} target="_blank" rel="noopener noreferrer" className={pillLink}>
            <ExternalLink size={17} aria-hidden /> F&amp;R Studios
          </a>
        </div>
      </div>
    </section>
  );
}
