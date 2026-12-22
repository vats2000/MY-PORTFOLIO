"use client";

import { useCallback, useSyncExternalStore } from "react";

/** Follows a media query. False on the server and during hydration. */
export function useMedia(query: string) {
  const subscribe = useCallback(
    (update: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", update);
      return () => list.removeEventListener("change", update);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export const useCalm = () => useMedia("(prefers-reduced-motion: reduce)");
