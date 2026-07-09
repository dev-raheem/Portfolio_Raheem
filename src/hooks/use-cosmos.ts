"use client";

import { useSyncExternalStore } from "react";
import { cosmos, type CosmosState } from "@/lib/cosmos-store";

const serverSnapshot = cosmos.get();

/** Subscribe React components to the cosmos store (re-renders on notify). */
export function useCosmos<T>(selector: (s: CosmosState) => T): T {
  return useSyncExternalStore(
    cosmos.subscribe,
    () => selector(cosmos.get()),
    () => selector(serverSnapshot)
  );
}
