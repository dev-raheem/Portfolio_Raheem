"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Palette } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AUTO_MS, themes, type ThemeDef } from "@/lib/themes";
import { nextThemeId, setAuto, setTheme, useThemeState } from "@/lib/theme-store";
import { cn } from "@/lib/utils";

/** Runs auto mode: steps to the next theme every AUTO_MS while the tab is visible. Mount once. */
export function useAutoTheme() {
  const { id, auto } = useThemeState();
  useEffect(() => {
    if (!auto) return;
    const t = window.setTimeout(() => {
      if (document.hidden) return;
      const btn = document.querySelector<HTMLElement>("[data-theme-picker]");
      const r = btn?.getBoundingClientRect();
      const origin = r && r.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : undefined;
      setTheme(nextThemeId(id), origin);
    }, AUTO_MS);
    return () => window.clearTimeout(t);
  }, [id, auto]);
}

function Swatch({ theme, on, onPick }: { theme: ThemeDef; on: boolean; onPick: (e: React.MouseEvent) => void }) {
  const [paper, ink, accent] = theme.swatch;
  return (
    <button
      type="button"
      onClick={onPick}
      aria-pressed={on}
      className="group flex flex-col items-center gap-1.5 rounded-2xl p-1.5 text-[11px] font-semibold transition-colors hover:bg-ink/5"
    >
      <span
        className={cn(
          "relative flex h-11 w-11 items-center justify-center rounded-full ring-offset-2 ring-offset-paper transition-transform group-hover:scale-110",
          on ? "ring-2 ring-red" : "ring-1 ring-ink/15"
        )}
        style={{ background: `linear-gradient(135deg, ${paper} 0 50%, ${accent} 50% 100%)` }}
      >
        <span className="absolute bottom-1.5 left-1.5 h-2.5 w-2.5 rounded-full" style={{ background: ink }} />
        {on && <Check size={16} strokeWidth={3} style={{ color: ink }} className="drop-shadow" aria-hidden />}
      </span>
      {theme.name}
    </button>
  );
}

function AutoSwitch() {
  const { auto } = useThemeState();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={auto}
      onClick={() => setAuto(!auto)}
      className="flex w-full items-center justify-between gap-3 rounded-2xl bg-ink/5 px-3 py-2.5 text-left"
    >
      <span>
        <span className="block text-sm font-semibold">Auto</span>
        <span className="block text-[11px] text-muted">New theme every {AUTO_MS / 1000}s</span>
      </span>
      <span className={cn("relative h-6 w-11 shrink-0 rounded-full transition-colors", auto ? "bg-red" : "bg-ink/20")}>
        <span
          className={cn(
            "absolute top-0.5 h-5 w-5 rounded-full bg-paper shadow transition-transform",
            auto ? "translate-x-[22px]" : "translate-x-0.5"
          )}
        />
      </span>
    </button>
  );
}

function Grid({ onPicked }: { onPicked?: () => void }) {
  const { id } = useThemeState();
  return (
    <div className="grid grid-cols-4 gap-1">
      {themes.map((t) => (
        <Swatch
          key={t.id}
          theme={t}
          on={t.id === id}
          onPick={(e) => {
            setAuto(false);
            setTheme(t.id, { x: e.clientX, y: e.clientY });
            onPicked?.();
          }}
        />
      ))}
    </div>
  );
}

/** Header button + popover. */
export function ThemePicker() {
  const [open, setOpen] = useState(false);
  const { auto } = useThemeState();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        data-theme-picker
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="Change colour theme"
        className="relative flex h-10 w-10 items-center justify-center rounded-full bg-ink text-paper transition-transform hover:scale-105 md:h-11 md:w-11"
      >
        <Palette size={18} strokeWidth={2.2} aria-hidden />
        {auto && (
          <span
            aria-hidden
            className="absolute -inset-1 animate-[spin_3s_linear_infinite] rounded-full border-2 border-dashed border-red"
          />
        )}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Colour themes"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-[calc(100%+10px)] w-[300px] origin-top-right rounded-3xl border border-line bg-paper p-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)]"
          >
            <p className="px-1.5 pb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-muted">Theme</p>
            <Grid />
            <div className="mt-2">
              <AutoSwitch />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Inline version for the mobile menu. */
export function ThemePickerInline() {
  return (
    <div>
      <p className="pb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-muted">Theme</p>
      <Grid />
      <div className="mt-2">
        <AutoSwitch />
      </div>
    </div>
  );
}
