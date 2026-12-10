"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { identity, nav } from "@/lib/content";
import { lockScroll, scrollToId } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import { ThemePicker, ThemePickerInline } from "./theme-picker";

function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const ids = ["hero", ...nav.map((n) => n.id)];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id === "hero" ? null : e.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

/** Downloads the résumé PDF. */
export function ResumeButton({ className, label = "Resume" }: { className?: string; label?: React.ReactNode }) {
  return (
    <a
      href={identity.resume}
      download
      className={cn(
        "group inline-flex items-center gap-1.5 rounded-full border border-ink/25 px-4 py-2.5 text-sm font-medium transition-colors hover:border-ink hover:bg-ink hover:text-paper",
        className
      )}
    >
      <Download size={15} className="transition-transform group-hover:translate-y-0.5" aria-hidden />
      {label}
    </a>
  );
}

export function HireButton({ className, label = "Hire me" }: { className?: string; label?: string }) {
  return (
    <button
      type="button"
      onClick={() => scrollToId("contact")}
      className={cn(
        "group inline-flex items-center gap-2 rounded-full bg-red px-5 py-3 font-medium text-on-red transition-transform hover:scale-[1.03] active:scale-95",
        className
      )}
    >
      {label}
      <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
    </button>
  );
}

export default function Header() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    // let the menu release the scroll lock before scrolling
    requestAnimationFrame(() => scrollToId(id));
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/80 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-2 px-4 min-[360px]:gap-4 md:h-[76px] md:px-14 lg:px-8 xl:px-14">
          <button
            type="button"
            onClick={() => go("top")}
            className="whitespace-nowrap font-display text-[20px] uppercase leading-none tracking-tight min-[360px]:text-[24px] sm:text-[28px] md:text-[30px]"
            aria-label={`${identity.name} — back to top`}
          >
            {identity.name}
            <span className="text-red">.</span>
          </button>

          <nav
            aria-label="Sections"
            className="absolute left-1/2 hidden -translate-x-1/2 rounded-full border border-line bg-paper/60 p-1 lg:left-[47%] lg:flex xl:left-1/2"
          >
            {nav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                aria-current={active === item.id ? "true" : undefined}
                className={cn(
                  "relative rounded-full px-3 py-2 text-[15px] transition-colors xl:px-4",
                  active === item.id ? "text-paper" : "text-ink hover:text-red"
                )}
              >
                {active === item.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            <div className="hidden sm:block">
              <ThemePicker />
            </div>
            <ResumeButton className="hidden sm:inline-flex" label={<span className="lg:hidden xl:inline">Resume</span>} />
            <HireButton className="px-3.5 py-2.5 text-sm min-[360px]:px-4 md:px-5 md:py-3 md:text-base [&>svg]:hidden min-[360px]:[&>svg]:block" />
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[60] flex flex-col bg-paper px-4 pb-8 pt-4"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-[24px] uppercase leading-none">
                {identity.name}
                <span className="text-red">.</span>
              </span>
              <button
                type="button"
                autoFocus
                onClick={() => setOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-paper"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <nav aria-label="Sections" className="mt-6 flex flex-1 flex-col justify-center">
              {nav.map((item, i) => (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05 }}
                  className="border-b border-line py-1.5 text-left font-display text-[11vw] uppercase leading-none transition-colors hover:text-red sm:text-[8vw]"
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>
            <div className="mt-5">
              <ThemePickerInline />
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
              <a href={`mailto:${identity.email}`} className="truncate text-sm text-muted underline-offset-4 hover:underline">
                {identity.email}
              </a>
              <ResumeButton label="Resume" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
