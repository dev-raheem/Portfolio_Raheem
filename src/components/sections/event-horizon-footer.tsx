"use client";

import { identity } from "@/lib/universe-data";

export default function EventHorizonFooter() {
  return (
    <footer className="relative z-10 border-t border-starlight/5 py-10 text-center">
      <p suppressHydrationWarning className="font-mono text-[10px] tracking-[0.35em] text-starlight/30">
        © {new Date().getFullYear()} {identity.name.toUpperCase()} · TRANSMITTED FROM{" "}
        {identity.location.toUpperCase()}
      </p>
      <p className="mt-2 font-mono text-[9px] tracking-[0.3em] text-starlight/20">
        BUILT INSIDE THE COSMIC ENGINE · NEXT.JS / CANVAS / FRAMER MOTION
      </p>
    </footer>
  );
}
