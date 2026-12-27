"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight, Github, Layers, Lock, MapPin, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { projects, type Project } from "@/lib/content";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { lockScroll } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import { container, SectionLabel } from "./ui";

const GAP = 950; // px between cards along the z axis
const SPOTS: [number, number][] = [
  [-21, -14],
  [21, 11],
  [-17, 17],
  [24, -15],
  [-25, 2],
  [15, -19],
  [2, 18],
];

function useMediaQuery(q: string) {
  const [match, setMatch] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const update = () => setMatch(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [q]);
  return match;
}

/* ---------------- card faces ---------------- */

const host = (url?: string) => (url ? new URL(url).hostname.replace(/^www\./, "") : "");

/** Typographic cover for projects without a screenshot. */
function Cover({ project, className }: { project: Project; className?: string }) {
  return (
    <div
      className={cn("relative flex flex-col justify-between overflow-hidden p-5 text-white", className)}
      style={{ background: project.color }}
    >
      <span className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-70">{project.type}</span>
      <span className="font-display text-[44px] uppercase leading-[0.9]">{project.name}</span>
      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] opacity-70">
        {project.stack.join(" · ")}
      </span>
    </div>
  );
}

function LiveBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-red px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-on-red",
        className
      )}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-on-red opacity-75 motion-reduce:hidden" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-on-red" />
      </span>
      Live
    </span>
  );
}

/** Browser title bar: traffic lights, the site's address, LIVE. */
function BrowserBar({ project, children }: { project: Project; children?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 border-b border-line bg-card px-3 py-2">
      <span className="flex gap-1.5" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
      </span>
      <span className="flex min-w-0 flex-1 items-center gap-1.5 truncate rounded-full bg-paper px-3 py-1 text-[11px] font-medium text-muted">
        <Lock size={10} aria-hidden /> {host(project.live)}
      </span>
      {children ?? <LiveBadge />}
    </div>
  );
}

/** Card: a little browser window; on hover the page scrolls by like a real visit. */
function CardFace({ project }: { project: Project }) {
  const shot = project.preview ?? project.image;
  return (
    <>
      <BrowserBar project={project} />
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-card">
        {shot && (
          <Image
            src={shot}
            alt={`${project.name} website`}
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition-[object-position] duration-[6000ms] ease-linear group-hover:object-bottom motion-reduce:transition-none"
          />
        )}
      </div>
      <div className="flex items-center justify-between gap-3 bg-paper px-4 py-3">
        <span className="truncate font-display text-[19px] uppercase leading-none">{project.name}</span>
        <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{project.type}</span>
      </div>
    </>
  );
}

/* ---------------- 3D fly-through (desktop) ---------------- */

function FlyCard({
  project,
  index,
  count,
  progress,
  onOpen,
}: {
  project: Project;
  index: number;
  count: number;
  progress: MotionValue<number>;
  onOpen: () => void;
}) {
  const [x, y] = SPOTS[index % SPOTS.length];
  const travel = (count - 1) * GAP + 1500;
  const z = useTransform(progress, (p) => -500 - index * GAP + p * travel);
  const transform = useTransform(z, (v) => `translate(-50%, -50%) translate3d(${x}vw, ${y}vh, ${v}px)`);
  const opacity = useTransform(z, [-3200, -2200, 350, 800], [0, 1, 1, 0]);
  const events = useTransform(opacity, (o) => (o > 0.4 ? "auto" : "none"));

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      style={{ transform, opacity, pointerEvents: events }}
      className="group absolute left-1/2 top-1/2 w-[380px] overflow-hidden rounded-xl border border-ink/10 text-left shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] transition-[box-shadow] hover:shadow-[0_40px_80px_-20px_rgb(var(--red)/0.45)]"
    >
      <CardFace project={project} />
      <span className="sr-only"> — open details</span>
    </motion.button>
  );
}

function FlyThrough({ list, onOpen }: ViewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-1, 1], [-5, 5]), { stiffness: 80, damping: 20 });
  const rotX = useSpring(useTransform(my, [-1, 1], [4, -4]), { stiffness: 80, damping: 20 });
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);

  return (
    <div ref={ref} style={{ height: `${(list.length + 1.5) * 75}vh` }} className="relative">
      <div
        className="sticky top-0 h-screen overflow-hidden"
        style={{ perspective: "1100px" }}
        onPointerMove={(e) => {
          mx.set((e.clientX / window.innerWidth) * 2 - 1);
          my.set((e.clientY / window.innerHeight) * 2 - 1);
        }}
      >
        <motion.div
          style={{ scale: titleScale }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
        >
          <p className="mb-4 text-[13px] font-bold uppercase tracking-[0.22em] text-red">
            Live websites I built · {list.length}
          </p>
          <h2 className="font-display text-[13vw] uppercase leading-[0.85] tracking-tight">
            My <span className="text-red">projects.</span>
          </h2>
        </motion.div>

        <motion.div className="absolute inset-0" style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}>
          {list.map((p, i) => (
            <FlyCard
              key={p.id}
              project={p}
              index={i}
              count={list.length}
              progress={scrollYProgress}
              onOpen={() => onOpen(p)}
            />
          ))}
        </motion.div>

        <div className="absolute inset-x-0 bottom-6 z-20 flex flex-col items-center gap-3">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-muted">
            Scroll to travel · Hover to browse · Click for the live preview
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- grid (phones, reduced motion) ---------------- */

type ViewProps = { list: Project[]; onOpen: (p: Project) => void };

function Grid({ list, onOpen }: ViewProps) {
  return (
    <div className={container}>
      <SectionLabel icon={Layers}>Live websites I built · {list.length}</SectionLabel>
      <h2 className="font-display text-[17vw] uppercase leading-[0.9] tracking-tight sm:text-[13vw]">
        My <span className="text-red">projects.</span>
      </h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {list.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onOpen(p)}
            className="group overflow-hidden rounded-xl border border-line text-left shadow-[0_20px_40px_-20px_rgba(0,0,0,0.35)]"
          >
            <CardFace project={p} />
            <span className="sr-only"> — open details</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------- live preview ---------------- */

/**
 * The full-page screenshot in a browser window. It scrolls by itself like a
 * visit; the moment the visitor scrolls, touches or hovers, it hands over.
 */
function LivePreview({ project }: { project: Project }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    if (!box || manual || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let last = 0;
    let wait = 900; // a beat on the hero first
    const step = (now: number) => {
      const dt = last ? now - last : 0;
      last = now;
      if (wait > 0) wait -= dt;
      else {
        const max = box.scrollHeight - box.clientHeight;
        box.scrollTop = box.scrollTop >= max - 1 ? 0 : box.scrollTop + dt * 0.09;
        if (box.scrollTop === 0) wait = 1200;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [manual]);

  const stop = () => setManual(true);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)]">
      <BrowserBar project={project}>
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-red px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-on-red"
        >
          Open <ArrowUpRight size={12} aria-hidden />
        </a>
      </BrowserBar>
      <div
        ref={boxRef}
        onWheel={stop}
        onTouchStart={stop}
        onPointerDown={stop}
        onMouseEnter={stop}
        className="relative h-[46svh] overflow-y-auto overscroll-contain md:h-[52svh]"
        data-lenis-prevent
        tabIndex={0}
        aria-label={`${project.name} — full page preview, scrollable`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.preview ?? project.image}
          alt={`${project.name} — full page`}
          className="block w-full select-none"
          draggable={false}
        />
      </div>
    </div>
  );
}

/* ---------------- details dialog ---------------- */

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    lockScroll(true);
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
      previous?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-h-[94svh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-paper sm:rounded-3xl"
        data-lenis-prevent
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-paper/90 px-5 py-3 backdrop-blur md:px-8">
          <p className="truncate font-display text-[22px] uppercase leading-none">{project.name}</p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-paper"
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-5 md:px-8">
          {project.live && !project.liveDown && (project.preview || project.image) ? (
            <LivePreview project={project} />
          ) : (
            <Cover project={project} className="aspect-[16/9] w-full rounded-2xl" />
          )}
        </div>

        <div className="p-6 md:p-10">
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
            {project.kind === "live" && <LiveBadge />}
            <span className="font-semibold uppercase tracking-[0.12em]">{project.type}</span>
            {project.place && (
              <span className="flex items-center gap-1">
                <MapPin size={14} aria-hidden /> {project.place}
              </span>
            )}
          </div>
          <h3 id="project-title" className="mt-4 font-display text-[44px] uppercase leading-[0.92] md:text-[64px]">
            {project.name}
          </h3>
          <p className="mt-4 text-lg leading-relaxed text-muted">{project.description}</p>

          <h4 className="mt-8 text-[13px] font-bold uppercase tracking-[0.22em] text-red">What I built</h4>
          <ul className="mt-3 space-y-2.5">
            {project.built.map((b) => (
              <li key={b} className="flex gap-3 leading-relaxed">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red" aria-hidden />
                {b}
              </li>
            ))}
          </ul>

          <ul className="mt-8 flex flex-wrap gap-2">
            {project.stack.map((t) => (
              <li key={t} className="rounded-full border border-ink/20 px-3 py-1 text-xs font-semibold">
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.live && !project.liveDown && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-red px-5 py-3 font-medium text-on-red"
              >
                Visit live site <ArrowUpRight size={17} aria-hidden />
              </a>
            )}
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-5 py-3 font-medium transition-colors hover:bg-ink hover:text-paper"
              >
                <Github size={17} aria-hidden /> View code on GitHub
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 px-2 py-3 text-sm text-muted">
                <Lock size={15} aria-hidden /> Code in a private GitHub repo
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/** Open/close state for the project dialog, portalled to <body>. */
function useProjectDialog() {
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dialog =
    mounted &&
    createPortal(
      <AnimatePresence>{open && <ProjectDialog key={open.id} project={open} onClose={close} />}</AnimatePresence>,
      document.body
    );
  return { openProject: setOpen, dialog };
}

/* ---------------- section ---------------- */

export default function Work() {
  const { openProject, dialog } = useProjectDialog();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const reduced = usePrefersReducedMotion();
  const list = projects.filter((p) => p.kind === "live");
  const fly = desktop && !reduced;

  return (
    <section id="work" className={cn("relative z-10 bg-paper", fly ? "" : "py-24")}>
      {fly ? <FlyThrough list={list} onOpen={openProject} /> : <Grid list={list} onOpen={openProject} />}
      <div className={cn(container, fly ? "pb-20 pt-6 md:pb-28" : "pt-12")}>
        <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-muted">Visit the live sites</p>
        <ul className="flex flex-wrap gap-2">
          {list
            .filter((p) => p.live && !p.liveDown)
            .map((p) => (
              <li key={p.id} className="max-w-full">
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener"
                  className="group inline-flex max-w-full items-center gap-1.5 rounded-full border border-ink/20 px-4 py-2 text-sm font-medium transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                >
                  <span className="truncate">{host(p.live)}</span>
                  <ArrowUpRight
                    size={14}
                    aria-hidden
                    className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </li>
            ))}
        </ul>
      </div>
      {/* portalled to <body>: inside the section's z-10 stacking context it would sit under the header */}
      {dialog}
    </section>
  );
}
