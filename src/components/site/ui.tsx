import type { LucideIcon } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Endless horizontal strip. `children` is one run of items; it is rendered
 * twice and the track slides by exactly one run, so the loop is seamless.
 * Pass enough items that one run is wider than the screen (use `repeat`).
 */
export function Marquee({
  children,
  duration = 30,
  reverse = false,
  repeat = 2,
  className,
}: {
  children: ReactNode;
  duration?: number;
  reverse?: boolean;
  repeat?: number;
  className?: string;
}) {
  const run = Array.from({ length: repeat }, (_, i) => (
    <div key={i} className="flex shrink-0 items-center">
      {children}
    </div>
  ));
  return (
    <div className={cn("flex overflow-hidden", className)}>
      <div
        className="flex w-max animate-marquee"
        style={
          {
            "--marquee-duration": `${duration}s`,
            animationDirection: reverse ? "reverse" : undefined,
          } as CSSProperties
        }
      >
        <div className="flex shrink-0">{run}</div>
        <div className="flex shrink-0" aria-hidden>
          {run}
        </div>
      </div>
    </div>
  );
}

/** Small red uppercase label with an icon, above each section title. */
export function SectionLabel({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.22em] text-red">
      <Icon size={15} strokeWidth={2.6} aria-hidden />
      {children}
    </p>
  );
}

/** Giant condensed section heading. */
export function SectionTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "font-display text-[17vw] uppercase leading-[0.92] tracking-tight sm:text-[13vw] lg:text-[150px]",
        className
      )}
    >
      {children}
    </h2>
  );
}

export const container = "mx-auto w-full max-w-[1440px] px-4 md:px-14";
