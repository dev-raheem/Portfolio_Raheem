"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Cycles through phrases with type / hold / erase phases.
 * Returns the currently visible slice of the active phrase.
 */
export function useTypingLoop(
  phrases: string[],
  opts: { typeMs?: number; eraseMs?: number; holdMs?: number } = {}
) {
  const { typeMs = 65, eraseMs = 32, holdMs = 1600 } = opts;
  const [text, setText] = useState("");
  const stateRef = useRef({ phraseIdx: 0, charIdx: 0, mode: "type" as "type" | "hold" | "erase" });

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let cancelled = false;

    const tick = () => {
      if (cancelled) return;
      const s = stateRef.current;
      const phrase = phrases[s.phraseIdx];

      if (s.mode === "type") {
        s.charIdx++;
        setText(phrase.slice(0, s.charIdx));
        if (s.charIdx >= phrase.length) {
          s.mode = "hold";
          timer = setTimeout(tick, holdMs);
        } else {
          timer = setTimeout(tick, typeMs);
        }
      } else if (s.mode === "hold") {
        s.mode = "erase";
        timer = setTimeout(tick, eraseMs);
      } else {
        s.charIdx--;
        setText(phrase.slice(0, s.charIdx));
        if (s.charIdx <= 0) {
          s.mode = "type";
          s.phraseIdx = (s.phraseIdx + 1) % phrases.length;
          timer = setTimeout(tick, 400);
        } else {
          timer = setTimeout(tick, eraseMs);
        }
      }
    };

    timer = setTimeout(tick, typeMs);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [phrases, typeMs, eraseMs, holdMs]);

  return text;
}
