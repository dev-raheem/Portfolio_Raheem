"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { identity } from "@/lib/content";

const DURATION = 2100; // ms for 0 → 100 %
const STEP = 520; // ms between background colours
const ROLE = "Software Developer";
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}[]#$%&*+=?";

/**
 * Bold theme accents that white text reads well on, so the text never changes colour.
 * Kept in colour-wheel order, so each step goes to a neighbouring hue instead of through mud.
 */
const PALETTE = [
  "rgb(255 46 31)", // classic red
  "rgb(255 106 19)", // sunset orange
  "rgb(5 150 105)", // emerald
  "rgb(22 93 255)", // ocean blue
  "rgb(124 58 237)", // lavender violet
  "rgb(255 46 136)", // neon pink
];
const TEXT = "rgb(255 255 255)";
/** First paint (server HTML) is ink, so there is no fixed colour before the shuffle starts. */
const INK = "rgb(13 13 13)";

/** The palette walked around the wheel from a random colour, in a random direction. */
function randomWalk<T>(list: T[]) {
  const start = Math.floor(Math.random() * list.length);
  const dir = Math.random() < 0.5 ? 1 : -1;
  return list.map((_, i) => list[(start + dir * i + list.length * 2) % list.length]);
}

/** Text that decodes from random characters into `text`, left to right. */
function Scramble({ text, go, delay, duration, reduced }: { text: string; go: boolean; delay: number; duration: number; reduced: boolean }) {
  const [shown, setShown] = useState(() => text.replace(/\S/g, " "));

  useEffect(() => {
    if (!go) return;
    if (reduced) {
      setShown(text);
      return;
    }
    let raf = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const t = (now - start - delay) / duration;
      if (t >= 1) {
        setShown(text);
        return;
      }
      if (t >= 0) {
        const settled = Math.floor(t * text.length);
        setShown(
          text
            .split("")
            .map((ch, i) => (ch === " " || i < settled ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
            .join("")
        );
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [go, text, delay, duration, reduced]);

  return <>{shown}</>;
}

/**
 * Full-screen intro: the background walks through the theme colours (from a new colour on every
 * visit), "RAHEEM KHAN" rises letter by letter, "Software Developer" decodes like code, and a
 * bar runs to 100 %. Then the panel slides away (exit lives in the parent's AnimatePresence).
 */
export default function Loader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [go, setGo] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [colors, setColors] = useState([INK]);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(isReduced);
    setColors(randomWalk(PALETTE));

    const total = isReduced ? 300 : DURATION;
    let raf = 0;
    let start = 0;
    let finished = false;
    let timer = 0;
    let swap = 0;

    const tick = (now: number) => {
      if (!start) start = now;
      const t = Math.min(1, (now - start) / total);
      setPct(Math.round((1 - Math.pow(1 - t, 2.2)) * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else if (!finished) {
        finished = true;
        timer = window.setTimeout(onDone, isReduced ? 0 : 380);
      }
    };

    // start once the display font is ready, so the letters don't swap mid-animation
    document.fonts.ready.then(() => {
      setGo(true);
      raf = requestAnimationFrame(tick);
      if (!isReduced) swap = window.setInterval(() => setStep((s) => s + 1), STEP);
    });
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      window.clearInterval(swap);
    };
  }, [onDone]);

  const color = colors[step % colors.length];
  const lines = [identity.first, identity.last];
  const rise = [0.16, 1, 0.3, 1] as const;
  const instant = { duration: 0 };

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-6"
      style={{ color: TEXT }}
      initial={{ y: 0, backgroundColor: INK }}
      animate={{ backgroundColor: color }}
      transition={{ duration: reduced ? 0 : 0.3, ease: "easeInOut" }}
      exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
      role="status"
      aria-label={`Loading ${identity.name}'s portfolio`}
    >
      <motion.div
        exit={{ y: -90, opacity: 0, transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }}
        className="flex flex-col items-center"
        aria-hidden
      >
        {lines.map((line, li) => (
          // each line is its own mask, so the letters rise out of nothing
          <div key={line} className="flex overflow-hidden px-[0.04em] pt-[0.06em] font-display text-[min(25vw,200px)] uppercase leading-[0.86] tracking-tight">
            {line.split("").map((ch, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={reduced ? false : { y: "115%", rotate: 10 }}
                animate={go ? { y: "0%", rotate: 0 } : undefined}
                transition={reduced ? instant : { delay: 0.1 + li * 0.22 + i * 0.05, duration: 0.85, ease: rise }}
              >
                {ch}
              </motion.span>
            ))}
          </div>
        ))}

        <div className="mt-6 flex items-center gap-3 md:mt-8 md:gap-4">
          <motion.span
            className="hidden h-px w-8 origin-right bg-current opacity-60 sm:block md:w-14"
            initial={reduced ? false : { scaleX: 0 }}
            animate={go ? { scaleX: 1 } : undefined}
            transition={reduced ? instant : { delay: 0.75, duration: 0.6, ease: rise }}
          />
          <motion.p
            className="whitespace-pre font-mono text-[clamp(12px,2.6vw,20px)] font-bold uppercase tracking-[0.28em]"
            initial={reduced ? false : { opacity: 0 }}
            animate={go ? { opacity: 1 } : undefined}
            transition={reduced ? instant : { delay: 0.75, duration: 0.3 }}
          >
            <span className="opacity-60">&lt; </span>
            <Scramble text={ROLE} go={go} delay={800} duration={900} reduced={reduced} />
            <span className="opacity-60"> /&gt;</span>
          </motion.p>
          <motion.span
            className="hidden h-px w-8 origin-left bg-current opacity-60 sm:block md:w-14"
            initial={reduced ? false : { scaleX: 0 }}
            animate={go ? { scaleX: 1 } : undefined}
            transition={reduced ? instant : { delay: 0.75, duration: 0.6, ease: rise }}
          />
        </div>
      </motion.div>

      <div className="absolute inset-x-6 bottom-7 flex items-end justify-between text-[11px] font-bold uppercase tracking-[0.3em] md:inset-x-14 md:bottom-10">
        <span className="opacity-70">Portfolio · {identity.location}</span>
        <span className="tabular-nums">{pct}%</span>
      </div>
      <div
        className="absolute inset-x-0 bottom-0 h-1 origin-left bg-current"
        style={{ transform: `scaleX(${pct / 100})` }}
        aria-hidden
      />
    </motion.div>
  );
}
