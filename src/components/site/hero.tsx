"use client";

import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Asterisk, MapPin, Star } from "lucide-react";
import Portrait3D from "./portrait-3d";
import { useEffect, useRef, useState } from "react";
import { identity } from "@/lib/content";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { scrollToId } from "@/lib/scroll";
import { cn, ramp } from "@/lib/utils";
import { useReady } from "./site-shell";
import { Marquee } from "./ui";

function Tape({
  items,
  variant,
  className,
  rotate,
  y,
}: {
  items: string[];
  variant: "red" | "ink";
  className?: string;
  rotate: number;
  y?: MotionValue<string>;
}) {
  const Sep = variant === "red" ? Star : Asterisk;
  return (
    <motion.div
      aria-hidden
      // rotation goes through framer too, or its inline transform would wipe a Tailwind rotate class
      style={{ rotate, y }}
      className={cn(
        "pointer-events-none absolute left-[-20vw] w-[140vw] py-2 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.35)] md:py-3",
        variant === "red" ? "bg-red text-on-red" : "bg-ink text-paper",
        className
      )}
    >
      <Marquee duration={variant === "red" ? 28 : 34} reverse={variant === "ink"} repeat={3}>
        {items.map((t) => (
          <span key={t} className="flex items-center">
            <span className="px-5 font-display text-[7vw] uppercase leading-none md:px-7 md:text-[46px]">
              {t}
            </span>
            <Sep size={26} className="shrink-0" fill={variant === "red" ? "currentColor" : "none"} strokeWidth={2.4} />
          </span>
        ))}
      </Marquee>
    </motion.div>
  );
}

function RotatingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setI((n) => (n + 1) % identity.roles.length), 1800);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="relative inline-flex h-[1em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={identity.roles[i]}
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          className="block text-red"
        >
          {identity.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const ready = useReady();
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const nameColor = useTransform(p, [0, 0.45], ["rgb(var(--ink) / 1)", "rgb(var(--ink) / 0.32)"]);
  const nameY = useTransform(p, [0, 1], ["0vh", "-8vh"]);
  const tapeRedY = useTransform(p, [0, 1], ["0vh", "5vh"]);
  const tapeInkY = useTransform(p, [0, 1], ["0vh", "6vh"]);
  const cueOpacity = useTransform(p, ramp(0, 0.15, 1, 0));

  return (
    <section
      id="hero"
      ref={ref}
      aria-label={`${identity.name}, ${identity.role}`}
      className={cn("relative", reduced ? "h-[100svh]" : "h-[170vh]")}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* giant name, behind everything */}
        <motion.div
          aria-hidden
          style={reduced ? undefined : { y: nameY }}
          className="pointer-events-none absolute inset-x-0 top-[68px] bottom-0 select-none font-display uppercase leading-[0.8] md:top-[76px]"
        >
          <motion.span
            style={reduced ? undefined : { color: nameColor }}
            className="absolute left-1/2 top-[3%] -translate-x-1/2 text-[26vw] tracking-tight md:text-[23vw] lg:text-[length:min(20vw,40vh)]"
          >
            {identity.first}
          </motion.span>
          <span className="text-outline absolute bottom-[-2%] right-[2%] text-[26vw] tracking-tight opacity-60 md:text-[23vw] lg:text-[length:min(20vw,40vh)]">
            {identity.last}
          </span>
        </motion.div>

        {/* 3D portrait: follows the mouse, turns with scroll, spins on click */}
        <Portrait3D progress={p} ready={ready} reduced={reduced} />

        {/* tapes */}
        <Tape
          items={identity.tapeTech}
          variant="red"
          className="top-[calc(80px+31vw)] sm:top-[54%]"
          rotate={-9}
          y={reduced ? undefined : tapeRedY}
        />
        <Tape
          items={identity.tapeRoles}
          variant="ink"
          className="top-[58%] sm:top-[64%]"
          rotate={6}
          y={reduced ? undefined : tapeInkY}
        />

        <h1 className="sr-only">
          {identity.name} — {identity.role}
        </h1>

        {/* role + location */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-paper via-paper/80 to-transparent pb-6 pt-16 md:pb-10"
        >
          <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 sm:flex-row sm:items-end sm:justify-between md:px-14">
            <div>
              <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-red">
                <span className="h-2 w-2 rounded-full bg-red" aria-hidden />
                {identity.headline}
              </p>
              <p className="whitespace-nowrap font-display text-[11vw] uppercase leading-[0.9] sm:text-[40px] md:text-[48px] lg:text-[56px]">
                Full Stack
                <br />
                Web Developer
              </p>
            </div>
            <div className="sm:text-right">
              <p className="whitespace-nowrap font-display text-[11vw] uppercase leading-[0.9] sm:text-[40px] md:text-[48px] lg:text-[56px]">
                I&apos;m a <RotatingRole />
              </p>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-muted sm:justify-end">
                <MapPin size={15} aria-hidden /> {identity.location}
              </p>
            </div>
          </div>
        </motion.div>

        {/* scroll cue */}
        <motion.button
          type="button"
          onClick={() => scrollToId("about")}
          style={reduced ? undefined : { opacity: cueOpacity }}
          className="absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-bold tracking-[0.4em] text-ink lg:flex"
          aria-label="Scroll to about"
        >
          SCROLL
          <span className="relative block h-10 w-px overflow-hidden bg-ink/15">
            <motion.span
              className="absolute inset-x-0 top-0 h-1/2 bg-red"
              animate={reduced ? undefined : { y: ["-100%", "200%"] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </motion.button>
      </div>
    </section>
  );
}
