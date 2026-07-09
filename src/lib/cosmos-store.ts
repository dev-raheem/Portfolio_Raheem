/**
 * Frame-rate friendly external store for the cosmos.
 * Canvas systems read this directly each frame (no React re-renders);
 * UI components subscribe via useSyncExternalStore when they need it.
 */
import { spacePhases, type SpacePhase } from "@/lib/universe-data";

export type CosmosState = {
  /** total page scroll progress 0–1 */
  scrollProgress: number;
  /** scroll velocity in px/frame, smoothed */
  scrollVelocity: number;
  /** current space phase */
  phase: SpacePhase;
  /** pointer position in viewport px (black hole center) */
  pointerX: number;
  pointerY: number;
  /** pointer speed, smoothed — black hole mass grows with motion */
  pointerSpeed: number;
  pointerActive: boolean;
  /** hero intro: 0 = forming, 1 = collapsed, 2 = exploded/complete */
  introStage: number;
};

const state: CosmosState = {
  scrollProgress: 0,
  scrollVelocity: 0,
  phase: spacePhases[0],
  pointerX: -9999,
  pointerY: -9999,
  pointerSpeed: 0,
  pointerActive: false,
  introStage: 0,
};

const listeners = new Set<() => void>();

export const cosmos = {
  get: () => state,

  set(partial: Partial<CosmosState>) {
    Object.assign(state, partial);
    listeners.forEach((l) => l());
  },

  /** mutate without notifying — for per-frame values read directly by canvases */
  setSilent(partial: Partial<CosmosState>) {
    Object.assign(state, partial);
  },

  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

export function phaseForProgress(p: number): SpacePhase {
  let current = spacePhases[0];
  for (const phase of spacePhases) {
    if (p >= phase.from) current = phase;
  }
  return current;
}
