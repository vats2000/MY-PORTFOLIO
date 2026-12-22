"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { EditLine } from "@/components/edit-line";
import { usePlayFilm, WatchButton } from "@/components/film-player";
import { Loop } from "@/components/loop";
import { external } from "@/components/ui/external";
import { edits } from "@/content/edits";
import { biggest, biggestWords as words, reelFilm } from "@/content/portfolio";
import { cn } from "@/lib/cn";

/** Where the face or the subject stands in each clip, as object-position. Checked over the whole of every clip. */
const subject: Record<string, number> = {
  "DUTapS-CFrL": 50,
  DTDl8zNkaDc: 54,
  DU3dyDrjjUJ: 62,
  DXkHCyniRmZ: 57,
  DVZASt5kcpq: 52,
  DUQ14jQFs0X: 66,
  "DcY-clCge9K": 53,
  "DZK-02xjFKM": 64,
};

/**
 * The eight biggest reels as one strip. One stands open at 9:16 and the others are slivers of it.
 * "37.7M" is set as wide as its open frame: it measures 2.56 ems, hence the sum in `--count`.
 * An opening frame grows by exactly what the closing one gives up, so no other frame moves and the one under the pointer stays under it.
 */
export function Reels() {
  const [open, setOpen] = useState(0);
  const aim = useRef({ reel: -1, timer: 0 });

  const settle = () => {
    clearTimeout(aim.current.timer);
    aim.current.reel = -1;
  };

  // Only a pointer that really moves opens a reel, not a page scrolling under it. The short wait lets it pass over a frame.
  const point = (reel: number, event: PointerEvent) => {
    if (event.pointerType === "touch" || (!event.movementX && !event.movementY)) return;
    if (reel === aim.current.reel) return;
    settle();
    if (reel === open) return;
    const timer = window.setTimeout(() => {
      settle();
      setOpen(reel);
    }, 60);
    aim.current = { reel, timer };
  };

  return (
    <section
      id="reels"
      className="on-ink overflow-clip bg-ink py-gap text-milk [--edge:min(var(--gut),96px)] [--frame:min(68vw,max(45svh,220px))] [--count:calc((var(--frame)-16px)/2.56)] lg:pt-[clamp(32px,min(4.6vw,5.4svh),88px)] lg:pb-[clamp(44px,4.6vw,88px)] lg:[--count:calc((var(--frame)-var(--edge)-16px)/2.56)] lg:[--frame:calc(var(--tall)*9/16)] lg:[--tall:min(max(300px,100svh-352px),46vw)]"
    >
      <div className="gap-x-8 px-(--edge) min-[75rem]:flex min-[75rem]:items-end min-[75rem]:justify-between">
        <h2 className="text-title min-[75rem]:whitespace-nowrap">{words.title}</h2>
        <p className="mt-[clamp(12px,1.2vw,28px)] text-balance text-ash-lit min-[75rem]:mt-0">{words.bar}</p>
      </div>
      <ul
        onPointerLeave={settle}
        className="no-scrollbar mt-7 flex snap-x snap-mandatory scroll-px-(--edge) gap-[3px] overflow-x-auto px-(--edge) lg:mt-[clamp(24px,2.6vw,44px)] lg:snap-none lg:overflow-visible lg:px-0"
      >
        {biggest.map((reel, i) => (
          <Reel
            key={reel.code}
            {...reel}
            first={i === 0}
            last={i === biggest.length - 1}
            open={i === open}
            onPoint={(event) => point(i, event)}
            onOpen={() => setOpen(i)}
          />
        ))}
      </ul>
    </section>
  );
}

type ReelProps = (typeof biggest)[number] & {
  first: boolean;
  last: boolean;
  open: boolean;
  onPoint: (event: PointerEvent) => void;
  onOpen: () => void;
};

function Reel({ first, last, open, onPoint, onOpen, ...reel }: ReelProps) {
  const { code, from, views, title, month } = reel;
  const film = reelFilm(reel);
  const play = usePlayFilm();
  const { marks, length } = edits[code];
  const shotAt = (second: number) => marks.filter((mark) => mark <= second).length;
  const [shot, setShot] = useState(shotAt(from));
  // The area of a count follows its views, so 37.7M is drawn against 4M to scale
  const scale = Math.sqrt(parseFloat(views) / parseFloat(biggest[0].views));
  // Shown only while the reel is open, until the frame has closed over it. Without scripts every reel shows it, in its own narrow column.
  const inside = cn("lg:transition-[visibility] lg:duration-450", !open && "lg:invisible lg:noscript:visible");

  return (
    <li
      data-film-panel
      style={{ "--scale": scale } as CSSProperties}
      className={cn(
        "relative w-(--frame) shrink-0 snap-start lg:w-auto lg:min-w-0 lg:overflow-x-clip lg:transition-[flex-grow,flex-basis] lg:duration-450 lg:ease-out",
        open ? "lg:grow-0 lg:basis-(--frame)" : "lg:grow lg:basis-0",
      )}
    >
      <div className="relative aspect-9/16 lg:aspect-auto lg:h-(--tall)">
        <Loop
          data-film-clip
          name={`e-${code}`}
          onTimeUpdate={(event) => setShot(shotAt(from + event.currentTarget.currentTime))}
          style={{ objectPosition: `${subject[code]}% 50%` }}
          className="size-full object-cover"
        />
        <button
          type="button"
          aria-label={`${views} views. ${title}, ${month}. ${words.play}`}
          onPointerMove={onPoint}
          onFocus={(event) => event.currentTarget.matches(":focus-visible") && onOpen()}
          onClick={(event) => (open ? play({ film, at: 0 }, event.currentTarget) : onOpen())}
          className="group absolute inset-0 hidden focus-visible:-outline-offset-3 lg:block"
        >
          <span
            className={cn(
              "absolute right-4 bottom-4 left-4 rounded-control bg-apricot py-3 text-base leading-tight font-semibold whitespace-nowrap text-ink transition-colors duration-150 group-hover:bg-apricot-lit",
              !open && "invisible",
            )}
          >
            {words.play}
          </span>
        </button>
      </div>
      <div className={cn("mt-[3px]", inside)}>
        <EditLine film={code} current={shot} className="text-apricot" />
      </div>

      <div className={cn("pt-5 pr-4 lg:relative lg:w-(--frame) lg:pt-6 lg:noscript:w-auto", first && "lg:pl-(--edge)", last && "lg:pr-(--edge)")}>
        <p className="font-semibold [font-kerning:none]">
          <span
            className={cn(
              "flex h-[calc(var(--count)*0.72)] items-end indent-[-0.035em] tracking-[-0.055em] text-[length:calc(var(--count)*var(--scale))] leading-[0.72] lg:origin-top-left lg:text-[length:var(--count)] lg:transition-[scale,translate,visibility] lg:duration-450 lg:ease-out",
              !open && "lg:invisible lg:scale-[calc(var(--scale)*0.4)]",
              !open && first && "lg:translate-x-[calc(12px-var(--edge))]",
            )}
          >
            {views}
          </span>
          <span
            className={cn(
              "absolute top-6 hidden text-[length:max(17px,calc(var(--count)*var(--scale)*0.4))] indent-[-0.035em] leading-[0.72] lg:block",
              first ? "left-3 tracking-[-0.055em]" : "left-0 tracking-[-0.035em]",
              open ? "invisible" : "transition-[visibility] delay-450 duration-0 motion-reduce:delay-0",
            )}
          >
            {views}
          </span>
        </p>
        {/* Closed reels keep their title in their own column, wherever the column can hold a line of it */}
        <p
          aria-hidden
          className={cn(
            "absolute top-[72px] hidden w-[calc((100vw-var(--frame))/7-20px)] text-small text-ash-lit min-[72rem]:block min-[72rem]:noscript:hidden",
            first ? "left-3 pr-3" : "left-0",
            open ? "invisible" : "transition-[visibility] delay-450 duration-0 motion-reduce:delay-0",
          )}
        >
          {title}
        </p>
        <div className={inside}>
          <h3 className="mt-5 text-lead font-semibold lg:noscript:text-body">{title}</h3>
          <p className="mt-3 text-ash-lit">
            {month}
            <span className="block">
              {marks.length + 1} shots in {Math.round(length)} seconds
            </span>
          </p>
          {/* On phones the whole card plays the reel. No press effect there: scaling the button would pull its cover off the card mid-tap */}
          <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 lg:mt-1">
            <WatchButton look="apricot" film={film} className="lg:hidden max-lg:after:absolute max-lg:after:inset-0 max-lg:active:scale-none">
              {words.play}
              <span className="sr-only">, {title}</span>
            </WatchButton>
            <a href={film.original} {...external} className="link relative py-2.5 font-semibold whitespace-nowrap">
              {words.link}
            </a>
          </p>
        </div>
      </div>
    </li>
  );
}
