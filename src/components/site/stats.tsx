"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/content";

function Counter({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setN(v),
    });
    return () => controls.stop();
  }, [inView, value]);

  return <span ref={ref}>{n.toFixed(decimals)}</span>;
}

export default function Stats() {
  return (
    <section aria-label="At a glance" className="relative z-10 border-y border-line bg-paper">
      <dl className="mx-auto grid max-w-[1440px] grid-cols-1 sm:grid-cols-3">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={
              "flex flex-col-reverse gap-3 px-4 py-10 md:px-14 md:py-14 " +
              (i > 0 ? "border-t border-line sm:border-l sm:border-t-0" : "")
            }
          >
            <dt className="text-xs font-bold uppercase tracking-[0.22em] text-muted md:text-sm">
              {s.label}
            </dt>
            <dd className="font-display text-[96px] leading-[0.85] md:text-[150px]">
              <Counter value={s.value} decimals={s.decimals} />
              <span className="text-red">{s.suffix}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
