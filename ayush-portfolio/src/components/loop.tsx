"use client";

import { useEffect, useRef, type ComponentProps } from "react";
import { usePlayback } from "@/components/playback";

type LoopProps = Omit<ComponentProps<"video">, "src" | "poster"> & {
  /** File name in /media without its extension. A poster with the same name sits next to it. */
  name: string;
  /** What the clip shows. Leave it out when the clip only decorates. */
  label?: string;
  active?: boolean;
};

/** A muted clip that loads when it comes near and plays only while it is on screen. */
export function Loop({ name, label, active = true, width = 540, height = 960, ...props }: LoopProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const { paused } = usePlayback();
  const play = active && !paused;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (!play) {
      video.pause();
      return;
    }
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return video.pause();
        if (!video.src) video.src = `/media/${name}.mp4`;
        video.play().catch(() => {});
      },
      { rootMargin: "80px" },
    );
    watcher.observe(video);
    return () => watcher.disconnect();
  }, [name, play]);

  return (
    <video
      ref={ref}
      poster={`/media/${name}.webp`}
      width={width}
      height={height}
      muted
      loop
      playsInline
      disablePictureInPicture
      preload="none"
      {...(label ? { "aria-label": label } : { "aria-hidden": true, tabIndex: -1 })}
      {...{ loading: "lazy" }}
      {...props}
    />
  );
}
