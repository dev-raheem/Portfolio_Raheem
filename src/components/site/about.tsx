"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ExternalLink, Github, Linkedin, UserRound } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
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

const settle = { type: "spring", stiffness: 160, damping: 18 } as const;

/**
 * Polaroid of Raheem: a red card behind it, a strip of tape on top, tilts with the mouse,
 * straightens and fans out on hover. Static when reduced motion is on.
 */
function PhotoCard({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 150, damping: 16 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 150, damping: 16 });

  const move = (e: React.PointerEvent) => {
    if (reduced || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const leave = () => {
    mx.set(0);
    my.set(0);
    setHover(false);
  };
  const lifted = hover && !reduced;

  return (
    <motion.div
      ref={ref}
      initial={reduced ? false : { opacity: 0, y: 70, rotate: -10 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      onPointerMove={move}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={leave}
      style={{ perspective: 900 }}
      className="relative mx-auto w-full max-w-[290px] min-[400px]:max-w-[320px] md:mx-0 md:max-w-none"
    >
      {/* red card behind */}
      <motion.div
        aria-hidden
        animate={lifted ? { rotate: 10, x: 18, y: 8 } : { rotate: 5, x: 8, y: 4 }}
        transition={settle}
        className="absolute inset-0 rounded-[28px] bg-red"
      />

      <motion.figure
        style={reduced ? undefined : { rotateX, rotateY }}
        animate={lifted ? { rotate: 0, scale: 1.03 } : { rotate: -3, scale: 1 }}
        transition={settle}
        className="relative rounded-[28px] border border-line bg-card p-3 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.45)]"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-[20px]">
          <Image
            src="/about/raheem-khan.jpg"
            alt="Raheem Khan in a black suit, smiling, outdoors"
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 768px) 300px, 320px"
            className={`object-cover object-top transition-transform duration-700 ease-out ${lifted ? "scale-[1.06]" : ""}`}
          />
        </div>
        <figcaption className="flex items-end justify-between gap-3 px-2 pb-2 pt-4">
          <span className="font-display text-[26px] uppercase leading-none">{identity.name}</span>
          <span className="pb-0.5 text-[11px] font-bold uppercase tracking-[0.2em] text-muted">{identity.location}</span>
        </figcaption>

        {/* strip of tape */}
        <span
          aria-hidden
          className="absolute -top-4 left-1/2 -translate-x-1/2 -rotate-6 bg-ink px-5 py-1.5 font-display text-lg uppercase tracking-wide text-paper shadow-[0_10px_24px_-10px_rgba(0,0,0,0.5)]"
        >
          Hello!
        </span>
      </motion.figure>
    </motion.div>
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
    <section id="about" className="relative z-10 overflow-x-clip bg-paper py-24 md:py-40">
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

        <div className="mt-16 grid grid-cols-1 gap-14 md:mt-24 md:grid-cols-[300px_minmax(0,1fr)] md:items-center md:gap-14 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-20">
          <PhotoCard reduced={reduced} />

          <div>
            <div className="grid gap-8 text-lg leading-relaxed text-muted xl:grid-cols-2 xl:gap-12">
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
        </div>
      </div>
    </section>
  );
}
