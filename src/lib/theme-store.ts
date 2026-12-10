"use client";

/** Tiny store that keeps the header picker, the mobile menu and auto mode in sync. */
import { useSyncExternalStore } from "react";
import { AUTO_KEY, KEY, themes } from "./themes";

type State = { id: string; auto: boolean };
const SERVER: State = { id: "classic", auto: false };
let state: State | null = null;
const listeners = new Set<() => void>();

function read(): State {
  if (state) return state;
  let auto = false;
  try {
    auto = localStorage.getItem(AUTO_KEY) === "1";
  } catch {
    /* storage blocked */
  }
  state = { id: document.documentElement.dataset.theme ?? "classic", auto };
  return state;
}

function emit(next: State) {
  state = next;
  listeners.forEach((l) => l());
}

export function useThemeState() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    read,
    () => SERVER
  );
}

/**
 * Switch theme. With an origin point the new theme grows out of it as a circle
 * (View Transitions API); browsers without it, or reduced motion, switch instantly.
 */
export function setTheme(id: string, origin?: { x: number; y: number }, persist = true) {
  const root = document.documentElement;
  const apply = () => {
    if (id === "classic") delete root.dataset.theme;
    else root.dataset.theme = id;
    const paper = themes.find((t) => t.id === id)?.swatch[0];
    if (paper) document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", paper));
    emit({ ...read(), id });
  };
  if (persist) {
    try {
      localStorage.setItem(KEY, id);
    } catch {
      /* the switch still works for this visit */
    }
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };
  if (!doc.startViewTransition || reduced) return apply();
  const x = origin?.x ?? window.innerWidth - 40;
  const y = origin?.y ?? 40;
  root.style.setProperty("--vt-x", `${x}px`);
  root.style.setProperty("--vt-y", `${y}px`);
  root.dataset.vt = "reveal";
  doc.startViewTransition(apply).finished.finally(() => delete root.dataset.vt);
}

export function setAuto(auto: boolean) {
  try {
    localStorage.setItem(AUTO_KEY, auto ? "1" : "0");
  } catch {
    /* fine */
  }
  emit({ ...read(), auto });
}

/** The theme after the current one, for auto mode. */
export function nextThemeId(id: string) {
  const i = themes.findIndex((t) => t.id === id);
  return themes[(i + 1) % themes.length].id;
}
