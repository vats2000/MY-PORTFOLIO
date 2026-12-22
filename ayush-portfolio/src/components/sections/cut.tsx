"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import shotSheet from "@/assets/shots-37m.webp";
import { usePlayback } from "@/components/playback";
import { SheetFrame } from "@/components/sheet-frame";
import { Button } from "@/components/ui/button";
import { external } from "@/components/ui/external";
import { cut } from "@/content/portfolio";
import { cn } from "@/lib/cn";
import { clock } from "@/lib/format";

const { shots, notes, length } = cut;
const shotAt = (time: number) =>
  Math.max(
    0,
    shots.findLastIndex((shot) => time >= shot.start),
  );
const [views, ...rest] = cut.title[0].split(" ");
const share = (seconds: number) => `${(seconds / length) * 100}%`;
/** The reel fades up from black for a moment. Starting after it keeps the poster and the film the same. */
const FADE_IN = 0.25;
/** The outline is painted under the frames, so the focus ring is repeated in a layer above them. */
const ring =
  "focus-visible:-outline-offset-3 focus-visible:after:pointer-events-none focus-visible:after:absolute focus-visible:after:inset-0 focus-visible:after:border-3 focus-visible:after:border-apricot";
const clamp = (i: number) => Math.min(shots.length - 1, Math.max(0, i));

/**
 * The 37.7M reel, playable shot by shot from its real cut times.
 * On wide screens the film stands on its own timeline: together they fill the window under the header.
 */
export function Cut() {
  const film = useRef<HTMLVideoElement>(null);
  const head = useRef<HTMLSpanElement>(null);
  const row = useRef<HTMLUListElement>(null);
  const touched = useRef(false);
  const { paused } = usePlayback();
  const [shot, setShot] = useState(0);
  const [time, setTime] = useState(0);
  const [used, setUsed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);

  const go = useCallback((to: number) => {
    const video = film.current;
    if (!video) return;
    touched.current = true;
    setUsed(true);
    const start = () => {
      video.currentTime = Math.max(FADE_IN, to + 0.02);
      video.play().catch(() => {});
    };
    if (video.readyState >= 1) return start();
    video.addEventListener("loadedmetadata", start, { once: true });
    video.load();
  }, []);

  const toggle = () => {
    const video = film.current;
    if (!video) return;
    touched.current = true;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  const toggleSound = () => {
    const video = film.current;
    if (!video) return;
    video.muted = !video.muted;
    // The first press plays it from the top, unless they are already somewhere they chose
    if (!video.muted && !touched.current) video.currentTime = FADE_IN;
    touched.current = true;
    if (video.muted) return;
    video.play().catch(() => {});
  };

  // Follow the film frame by frame while it plays
  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    const follow = () => {
      const now = film.current?.currentTime ?? 0;
      if (head.current) head.current.style.left = `${Math.min(99.7, (now / length) * 100)}%`;
      setShot(shotAt(now));
      setTime(Math.floor(now * 10) / 10);
      frame = requestAnimationFrame(follow);
    };
    follow();
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  // Starts quietly on screen, unless the visitor has already used the controls
  useEffect(() => {
    const video = film.current;
    if (!video) return;
    if (paused) video.pause();
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (!paused && !touched.current) video.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    watcher.observe(video);
    return () => watcher.disconnect();
  }, [paused]);

  // Keep the playing shot in view in the phone row, without moving the page
  useEffect(() => {
    const list = row.current;
    const item = list?.children[shot] as HTMLElement | undefined;
    if (list && item && used) list.scrollTo({ left: item.offsetLeft - (list.clientWidth - item.clientWidth) / 2, behavior: "smooth" });
  }, [shot, used]);

  const under = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    return shotAt(((event.clientX - box.left) / box.width) * length);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const next = { ArrowRight: shot + 1, ArrowUp: shot + 1, ArrowLeft: shot - 1, ArrowDown: shot - 1, Home: 0, End: shots.length - 1 }[event.key];
    if (next !== undefined) {
      setShot(clamp(next));
      go(shots[clamp(next)].start);
    } else if (event.key === "Enter" || event.key === " ") toggle();
    else return;
    event.preventDefault();
  };

  const said = `Shot ${shot + 1} of\u00a0${shots.length}, ${shots[shot].kind}, ${clock(shots[shot].start)}`;
  const step = (by: number) => go(shots[clamp(shot + by)].start);
  const note = used ? notes.find(({ from, to }) => time >= from && time < to) : undefined;

  return (
    <section
      id="edit"
      className="on-ink grid grid-cols-[minmax(0,1fr)_auto] overflow-clip bg-ink text-milk [--film:min(max(62svh,340px),150vw)] lg:grid-cols-[minmax(0,1fr)_auto_auto] lg:grid-rows-[auto_1fr_auto_auto] lg:[--film:calc(clamp(560px,min(100svh-var(--bar),78vw),1040px)-var(--strip)-79px)] lg:[--strip:clamp(116px,15.4svh,160px)]"
    >
      <div className="@container col-span-full px-gut pt-gap pb-7 lg:col-span-2 lg:row-start-1 lg:pt-[clamp(28px,5svh,56px)] lg:pb-0">
        <h2 className="text-[length:13cqw] leading-[0.92] font-semibold tracking-[-0.05em] lg:text-[length:min(13cqw,15.4svh,10.5rem)]">
          <span className="[font-kerning:none]">{views}</span> {rest.join(" ")} <span className="block">{cut.title[1]}</span>
        </h2>
      </div>

      <video
        ref={film}
        src={`/media/${cut.video}.mp4#t=${FADE_IN}`}
        poster={`/media/${cut.video}.webp`}
        width={540}
        height={960}
        muted
        loop
        playsInline
        preload="none"
        {...{ loading: "lazy" }}
        aria-label="The 37.7 million view reel, in Hindi, with sound"
        onClick={toggle}
        onPlay={() => {
          setUsed(true);
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        onSeeked={(event) => setShot(shotAt(event.currentTarget.currentTime))}
        onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
        onError={() => setFailed(true)}
        className="col-start-2 row-start-2 aspect-9/16 h-(--film) w-auto cursor-pointer self-end object-cover sm:row-span-2 lg:col-start-3 lg:row-span-2 lg:row-start-1"
      />

      <div className="col-span-full row-start-4 min-w-0 pt-[3px] lg:row-start-3">
        {/* Wide screens: every shot as wide as it is long */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Shots in the reel"
          aria-valuemin={1}
          aria-valuemax={shots.length}
          aria-valuenow={shot + 1}
          aria-valuetext={said}
          onKeyDown={onKeyDown}
          onPointerDown={(event) => {
            if (event.button) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            go(shots[under(event)].start);
          }}
          onPointerMove={(event) => {
            const i = under(event);
            if (event.currentTarget.hasPointerCapture(event.pointerId) && i !== shot) go(shots[i].start);
          }}
          className={cn("@container relative hidden h-(--strip) cursor-pointer touch-pan-y lg:block", ring)}
        >
          {shots.map(({ start, end }, i) => (
            <span
              key={start}
              style={
                {
                  left: share(start),
                  width: share(end - start),
                  "--i": i,
                  // One frame of the sheet covers the shot, whatever its width. The sheet's frames are 150 by 240.
                  "--cell": `max(${(((end - start) / length) * 100).toFixed(3)}cqw, var(--strip) * 0.625)`,
                } as CSSProperties
              }
              className="group absolute inset-y-0 overflow-clip border-l-2 border-ink first:border-0"
            >
              <span
                style={{ backgroundImage: `url(${shotSheet.src})` }}
                className="absolute inset-y-0 left-1/2 w-(--cell) -translate-x-1/2 bg-size-[calc(var(--cell)*27)_calc(var(--cell)*1.6)] bg-position-[calc(var(--cell)*var(--i)*-1)_calc((var(--strip)-var(--cell)*1.6)*0.36)]"
              />
              <span className={cn("absolute inset-0 transition-colors duration-150", used && i !== shot && "bg-ink/45", "group-hover:bg-transparent")} />
            </span>
          ))}
          {/* The shots the current note is about */}
          <span
            aria-hidden
            style={note && { left: share(note.from), width: share(note.to - note.from) }}
            className={cn("absolute top-0 h-1.5 bg-apricot", !note && "hidden")}
          />
          <span ref={head} aria-hidden className={cn("absolute -inset-y-1.5 left-0 w-1 bg-apricot", !used && "hidden")} />
        </div>

        {/* Phones: a row of equal frames, big enough for a thumb */}
        <ul ref={row} aria-label="Shots in the reel" className="no-scrollbar relative flex snap-x gap-[2px] overflow-x-auto lg:hidden">
          {shots.map(({ start, kind }, i) => (
            <li key={start} className="shrink-0 snap-start">
              <button
                type="button"
                aria-label={`Shot ${i + 1}, ${kind}, ${clock(start)}`}
                aria-current={used && i === shot}
                onClick={() => go(start)}
                className={cn("relative block transition-opacity duration-200", ring, used && i !== shot && "opacity-45")}
              >
                <SheetFrame sheet={shotSheet} frames={shots.length} index={i} className="h-25 w-15.5" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <ul className="col-span-full row-start-7 grid gap-x-8 gap-y-2 px-gut pt-8 pb-gap sm:col-span-1 sm:row-start-3 sm:self-end sm:pt-4 sm:pb-3 lg:col-span-2 lg:row-start-2 lg:grid-cols-3 lg:pt-6 lg:pb-[clamp(20px,3.4svh,36px)]">
        {notes.map(({ at, title, body }) => (
          <li key={title}>
            <button type="button" onClick={() => go(at)} className="group block w-full py-2 text-left">
              <strong
                className={cn(
                  "block text-lead font-semibold decoration-2 underline-offset-[0.2em] transition-colors duration-150 group-hover:underline",
                  note?.title === title && "text-apricot",
                )}
              >
                {title}
              </strong>
              <span className={cn("mt-2 block text-pretty", note?.title !== title && "text-ash-lit")}>{body}</span>
            </button>
          </li>
        ))}
      </ul>

      {/* On phones the shot is told beside the film, on wide screens under the strip */}
      <div className="col-start-1 row-start-2 flex flex-col justify-between pr-2 pb-3 pl-gut sm:flex-row sm:items-center sm:justify-start sm:gap-2 sm:self-start sm:pb-0 lg:col-start-2 lg:row-start-4 lg:self-center lg:pr-8 lg:pl-0">
        <p aria-live="off" className="text-small text-ash-lit sm:order-last lg:w-[9em] min-[77.5rem]:w-[15.5em] min-[77.5rem]:text-body">
          {failed ? "The video did not load. It is on Instagram." : used ? said : ""}
        </p>
        <div data-needs-js className="-ml-3 flex flex-col sm:flex-row lg:ml-0">
          {[-1, 1].map((by) => {
            const Arrow = by < 0 ? ArrowLeft : ArrowRight;
            return (
              <button
                key={by}
                type="button"
                aria-label={by < 0 ? "Previous shot" : "Next shot"}
                onClick={() => step(by)}
                className="grid size-11 place-items-center rounded-control transition-colors duration-150 hover:bg-ink-lit"
              >
                <Arrow aria-hidden className="size-5" strokeWidth={2} />
              </button>
            );
          })}
        </div>
      </div>

      <div data-needs-js className="col-span-full row-start-5 flex items-center gap-6 px-gut pt-5 lg:col-start-3 lg:row-start-4 lg:h-19 lg:p-0">
        <Button small look="apricot" onClick={toggleSound}>
          {muted ? "Play with sound" : "Turn sound off"}
        </Button>
        <button type="button" onClick={toggle} className="link min-h-11 font-semibold">
          {playing ? "Pause" : "Play"}
        </button>
      </div>

      <div className="col-span-full row-start-6 flex flex-wrap items-center gap-x-6 px-gut pt-3 sm:max-lg:pb-gap lg:col-span-1 lg:col-start-1 lg:row-start-4 lg:min-h-19 lg:content-center lg:pt-0 lg:pr-4">
        <p className="lg:text-small min-[77.5rem]:text-body">{cut.hint}</p>
        <a href={cut.link} {...external} className="link py-2.5 font-semibold whitespace-nowrap lg:py-1">
          See it on Instagram
        </a>
      </div>
    </section>
  );
}
