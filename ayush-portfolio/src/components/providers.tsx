"use client";

import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { FilmPlayer } from "@/components/film-player";
import { PlaybackProvider } from "@/components/playback";
import { useCalm } from "@/lib/use-media";

function SmoothScroll() {
  const calm = useCalm();
  useEffect(() => {
    if (calm || window.matchMedia("(pointer: coarse)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.14, stopInertiaOnNavigate: true });
    // The film player locks the page behind it
    const lock = new MutationObserver(() => (document.body.hasAttribute("data-scroll-locked") ? lenis.stop() : lenis.start()));
    lock.observe(document.body, { attributes: true, attributeFilter: ["data-scroll-locked"] });
    return () => {
      lock.disconnect();
      lenis.destroy();
    };
  }, [calm]);
  return null;
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}>
      <PlaybackProvider>
        <SmoothScroll />
        <FilmPlayer>{children}</FilmPlayer>
      </PlaybackProvider>
    </MotionConfig>
  );
}
