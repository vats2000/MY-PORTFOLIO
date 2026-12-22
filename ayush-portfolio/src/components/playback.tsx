"use client";

import { createContext, use, useState, type ReactNode } from "react";
import { useCalm } from "@/lib/use-media";

type Playback = { paused: boolean; setPaused: (paused: boolean) => void };

const PlaybackContext = createContext<Playback>({ paused: false, setPaused: () => {} });

/** One switch for every muted loop on the page. Starts paused for visitors who ask for less motion. */
export function PlaybackProvider({ children }: { children: ReactNode }) {
  const calm = useCalm();
  const [choice, setChoice] = useState<boolean | null>(null);
  return <PlaybackContext value={{ paused: choice ?? calm, setPaused: setChoice }}>{children}</PlaybackContext>;
}

export const usePlayback = () => use(PlaybackContext);
