"use client";

import { motion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import { identity } from "@/lib/content";

const W = 800;
const H = 520;
const DURATION = 1900; // ms for 0 → 100 %

/** A wave-topped rectangle whose top edge sits at `level` (0 = top, H = bottom). */
function wavePath(level: number, phase: number) {
  const amp = 14;
  const len = 220;
  let d = `M 0 ${H} L 0 ${level}`;
  for (let x = 0; x <= W; x += 20) {
    const y = level + Math.sin((x / len) * Math.PI * 2 + phase) * amp;
    d += ` L ${x} ${y.toFixed(1)}`;
  }
  return `${d} L ${W} ${H} Z`;
}

/**
 * Full-screen red intro: the name fills with white liquid from the bottom while
 * a counter runs to 100%, then the panel slides away (exit animation lives in
 * the parent's AnimatePresence).
 */
export default function Loader({ onDone }: { onDone: () => void }) {
  const clipId = useId().replace(/:/g, "");
  const pathRef = useRef<SVGPathElement>(null);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const total = reduced ? 300 : DURATION;
    let raf = 0;
    let start = 0;
    let finished = false;

    const tick = (now: number) => {
      if (!start) start = now;
      const t = Math.min(1, (now - start) / total);
      const eased = 1 - Math.pow(1 - t, 2.2);
      const level = H + 30 - eased * (H + 60);
      pathRef.current?.setAttribute("d", wavePath(level, now / 260));
      setPct(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else if (!finished) {
        finished = true;
        window.setTimeout(onDone, reduced ? 0 : 350);
      }
    };

    // start once the display font is ready so the letters don't swap mid-fill
    document.fonts.ready.then(() => {
      raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  const lines = [
    { text: identity.first, y: 236 },
    { text: identity.last, y: 500 },
  ];
  const textProps = {
    x: W / 2,
    textAnchor: "middle" as const,
    fontSize: 262,
    style: { fontFamily: "var(--font-anton), Impact, sans-serif", letterSpacing: "-2px" },
  };

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-red px-6"
      initial={{ y: 0 }}
      exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
      aria-live="polite"
      aria-label={`Loading ${pct}%`}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-[min(78vw,560px)] overflow-visible"
        aria-hidden
      >
        <defs>
          <clipPath id={clipId}>
            <path ref={pathRef} d={wavePath(H + 30, 0)} />
          </clipPath>
        </defs>
        {lines.map((l) => (
          <text
            key={`o-${l.text}`}
            {...textProps}
            y={l.y}
            fill="none"
            stroke="rgb(var(--on-red))"
            strokeWidth={1.5}
            strokeOpacity={0.9}
          >
            {l.text}
          </text>
        ))}
        <g clipPath={`url(#${clipId})`}>
          {lines.map((l) => (
            <text key={`f-${l.text}`} {...textProps} y={l.y} fill="rgb(var(--on-red))">
              {l.text}
            </text>
          ))}
        </g>
      </svg>
      <p className="mt-6 font-sans text-xs font-medium tabular-nums tracking-[0.3em] text-on-red">
        {pct}%
      </p>
    </motion.div>
  );
}
