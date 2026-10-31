"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Returns true only on the client — use to avoid hydration mismatches with persisted stores. */
export function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
