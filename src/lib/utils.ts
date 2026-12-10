import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

/**
 * Map v from [inA, inB] to [outA, outB], clamped. Used as a function transform
 * for scroll-linked opacity: framer-motion hands array-form opacity transforms
 * of a targeted useScroll to the browser's scroll timeline, which maps the
 * offsets wrongly; a function transform keeps it on framer's own path.
 */
export const ramp =
  (inA: number, inB: number, outA: number, outB: number) => (v: number) =>
    lerp(outA, outB, clamp((v - inA) / (inB - inA), 0, 1));

/** Linear interpolation between two hex colors, t in [0,1] */
export function lerpColor(hexA: string, hexB: string, t: number): string {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const r = Math.round(lerp(a[0], b[0], t));
  const g = Math.round(lerp(a[1], b[1], t));
  const bl = Math.round(lerp(a[2], b[2], t));
  return `rgb(${r},${g},${bl})`;
}

export function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

export function rgba(hex: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${alpha})`;
}
