"use client";

import { AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { lockScroll, setLenis } from "@/lib/scroll";
import Loader from "./loader";
import ScrollProgress from "./scroll-progress";
import { useAutoTheme } from "./theme-picker";

/** True once the intro loader has finished — the hero waits for it. */
const ReadyContext = createContext(false);
export const useReady = () => useContext(ReadyContext);

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const finishLoading = useCallback(() => setReady(true), []);
  useAutoTheme();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const lenis = new Lenis({ lerp: 0.1, autoRaf: true });
    setLenis(lenis);
    return () => {
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    lockScroll(!ready);
    if (!ready) window.scrollTo(0, 0);
  }, [ready]);

  return (
    <ReadyContext.Provider value={ready}>
      <AnimatePresence>
        {!ready && <Loader key="loader" onDone={finishLoading} />}
      </AnimatePresence>
      <ScrollProgress />
      {children}
    </ReadyContext.Provider>
  );
}
