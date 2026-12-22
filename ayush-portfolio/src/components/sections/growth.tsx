"use client";

import { Play } from "lucide-react";
import { motion, transform, useMotionValue, useMotionValueEvent, useScroll, useTransform, type MotionStyle, type MotionValue } from "motion/react";
import { useEffect, useRef, useState, type PointerEvent, type Ref } from "react";
import { Figures } from "@/components/figures";
import { WatchLink } from "@/components/film-player";
import { Loop } from "@/components/loop";
import { reelNumber, reels } from "@/content/astro-soonia-reels";
import { biggest, growth, reelFilm } from "@/content/portfolio";
import { cn } from "@/lib/cn";
import { formatDate, shortNumber } from "@/lib/format";
import { useMedia } from "@/lib/use-media";

/** Only heard by screen readers: the name of the hidden slider that lets the keyboard read the chart. */
const LOOK_UP = "Look up any reel";

const COUNT = reels.length;
const FINAL = reels[COUNT - 1].total;
const LAST = growth.chapters.length - 1;

/** The clips on the hill are this share of the window wide. Any wider and the last two would touch. */
const CLIP = 0.095;

/** The reel the line stands at while each chapter is read: his start, the end of December, just past the breakout, today. */
const TAKE_OVER = 100;
const DECEMBER = reels.filter(({ date }) => date < new Date("2026-01-01")).length;
const BREAKOUT = reelNumber(growth.breakout);
const STOPS = [TAKE_OVER, DECEMBER, Math.ceil(BREAKOUT + CLIP * COUNT) + 1, COUNT];
const reelAtProgress = transform([0, 0.05, 0.2, 0.3, 0.52, 0.62, 0.9], [STOPS[0], STOPS[0], STOPS[1], STOPS[1], STOPS[2], STOPS[2], STOPS[3]]);
const chapterAt = (reel: number) => STOPS.findIndex((stop) => reel <= stop);

/** Total after a reel, and the height of the line between two reels, as a share of today's total */
const totalAt = (reel: number) => (reel < 1 ? 0 : reels[Math.min(COUNT, Math.floor(reel)) - 1].total);
const heightAt = (reel: number) => (totalAt(reel) + (totalAt(reel + 1) - totalAt(reel)) * (reel % 1)) / FINAL;

const line = reels.reduce((d, { total }, i) => `${d}L${i + 1} ${(100 - (total / FINAL) * 100).toFixed(2)}`, "M0 100");
// A hair deeper than zero, so it overlaps the strip of paper under it
const hill = `${line}V100.6H0Z`;

/** Each chapter's reel stands behind the ridge at its own place, its foot where the line passes its left edge. The breakout stands on the step it made. */
const milestones = growth.chapters
  .flatMap(({ clip }) => (clip ? [{ clip, reel: reelNumber(clip.slice(2)), views: viewsOf(clip) }] : []))
  .map(({ reel, ...milestone }) => {
    const left = reel === BREAKOUT ? reel : reel - (CLIP / 2) * COUNT;
    return { ...milestone, left, right: left + CLIP * COUNT, foot: heightAt(left) };
  });

function reelOf(clip: string) {
  return biggest.find(({ code }) => clip.endsWith(code))!;
}
function viewsOf(clip: string) {
  return `${reelOf(clip).views} views`;
}

export function Growth() {
  const story = useRef<HTMLElement>(null);
  const land = useRef<HTMLElement>(null);
  const pinned = useMedia("(min-width: 56.25rem) and (min-height: 560px) and (prefers-reduced-motion: no-preference)");
  const calm = useMedia("(prefers-reduced-motion: reduce)");
  // The server sends the finished chart, so it reads with scripts off
  const reached = useMotionValue(COUNT);
  const [chapter, setChapter] = useState(LAST);

  // Wide screens: the line follows four chapters of scroll. Phones: it draws once as the hill comes into view.
  const { scrollYProgress: reading } = useScroll({ target: story, offset: ["start 60px", "end end"] });
  const { scrollYProgress: rising } = useScroll({ target: land, offset: ["start 0.9", "end 1"] });

  const draw = () => reached.set(calm ? COUNT : pinned ? reelAtProgress(reading.get()) : TAKE_OVER + rising.get() * (COUNT - TAKE_OVER));
  useMotionValueEvent(rising, "change", draw);
  useMotionValueEvent(reading, "change", draw);
  useMotionValueEvent(reached, "change", (reel) => setChapter(chapterAt(reel)));
  useEffect(draw, [reached, calm, pinned, reading, rising]);

  return (
    <section
      id="growth"
      ref={story}
      className="bg-milk [--ground:52px] [--hill:62vw] [--number:calc((100vw-2*var(--gut))/3.17)] sm:[--hill:48vw] lg:[--ground:clamp(44px,6svh,60px)] lg:[--hill:clamp(260px,30vw,480px)] lg:[--number:min(11vw,16.5svh)] roomy:h-[calc(100svh+200svh)] roomy:[--hill:min((100svh-var(--bar))*0.66-70px,46vw)]"
    >
      <noscript>
        <style>{`#growth,#growth>div{height:auto!important;position:static!important}#growth ol{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(15em,1fr))!important}#growth li{grid-area:auto!important;max-width:none!important}#growth figure{position:relative!important;margin-top:calc(var(--number)*1.4 + 32px)!important}`}</style>
      </noscript>
      <div className="flex flex-col pt-gap roomy:sticky roomy:top-bar roomy:h-[calc(100svh-var(--bar))] roomy:overflow-clip roomy:pt-[clamp(20px,3.4svh,40px)]">
        <h2 className="px-gut text-title">
          {growth.title.split(/(?<=\.) /).map((sentence, i) => (
            <span key={sentence} className="max-lg:block">
              {i > 0 && " "}
              {sentence}
            </span>
          ))}
        </h2>

        <ol className="relative z-20 mt-10 grid grid-cols-1 gap-x-8 gap-y-12 min-[44rem]:grid-cols-2 min-[44rem]:px-gut lg:grid-cols-4 roomy:pointer-events-none roomy:mt-[clamp(18px,3.4svh,40px)] roomy:grid-cols-1">
          {growth.chapters.map(({ title, body, clip }, i) => (
            <li
              key={title}
              data-moves
              className={cn(
                "flex items-start justify-between gap-5 max-[43.99rem]:pl-gut roomy:col-start-1 roomy:row-start-1 roomy:h-max",
                // The last chapter shares the picture with all three reels, so it keeps to their left
                i === LAST ? "roomy:max-w-[calc(34.6vw-var(--gut)-28px)]" : "roomy:max-w-[calc(43vw-var(--gut))]",
                i === chapter ? "roomy:pointer-events-auto" : "roomy:opacity-0",
              )}
            >
              <div className={cn(!clip && "max-[43.99rem]:pr-gut")}>
                <h3 className="text-name">{title}</h3>
                <p className="mt-3 lg:mt-[clamp(8px,1.6svh,16px)] lg:text-lead">
                  <Figures>{body}</Figures>
                </p>
              </div>
              {clip && (
                <div className="w-[min(34%,9.5rem)] shrink-0 max-[22rem]:w-[24%] min-[44rem]:w-[29%] lg:hidden">
                  <WatchLink film={reelFilm(reelOf(clip))} aria-label={`Play the reel with ${viewsOf(clip)}`} className="relative block">
                    <Loop name={clip} className="aspect-9/16 w-full bg-transparent object-cover" />
                    <PlayMark />
                  </WatchLink>
                  <p className="mt-1.5 text-small font-semibold">
                    <Figures>{viewsOf(clip)}</Figures>
                  </p>
                </div>
              )}
            </li>
          ))}
        </ol>

        <Land ref={land} reached={reached} />
      </div>
    </section>
  );
}

/** The running total as a hill of apricot paper. The strip under it is the same paper as the next section. */
function Land({ ref, reached }: { ref: Ref<HTMLElement>; reached: MotionValue<number> }) {
  const [seen, setSeen] = useState(COUNT);
  const [picked, setPicked] = useState<number | null>(null);
  const x = useTransform(reached, (reel) => reel / COUNT);
  const y = useTransform(reached, heightAt);
  const views = useTransform(reached, (reel) => shortNumber(totalAt(reel)));
  // Two layers sliding against each other uncover the hill without moving it. The cover hangs 4px off the left
  // of the window, so it can run 2px ahead of the line and never slice a steep climb in half.
  const cover = useTransform(x, (share) => `calc((100% - 4px) * ${share - 1} + 2px)`);
  const hold = useTransform(x, (share) => `calc(100% * ${1 - share} - 2px)`);

  // Each reel cuts in once the line has passed under the whole of it
  useMotionValueEvent(reached, "change", (reel) => setSeen(milestones.filter(({ right }) => right <= reel).length));

  const point = (event: PointerEvent<HTMLInputElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    setPicked(Math.min(COUNT, Math.max(1, Math.ceil(((event.clientX - box.left) / box.width) * COUNT))));
  };

  return (
    <motion.figure
      ref={ref}
      style={{ "--x": x, "--y": y } as MotionStyle}
      className="@container relative mt-14 lg:mt-[calc(var(--number)*1.4+32px)] lg:h-[calc(var(--hill)+var(--ground))] roomy:absolute roomy:inset-x-0 roomy:bottom-0 roomy:mt-0"
    >
      {/* Rides beside the head of the line, and stops at the right margin */}
      <figcaption className="px-gut pb-5 lg:absolute lg:bottom-(--ground) lg:left-0 lg:z-10 lg:p-0 lg:pb-3 lg:[translate:min(calc(var(--x)*100cqw+16px),calc(100cqw-var(--gut)-100%))_calc(var(--y)*var(--hill)*-1)]">
        <motion.b className="-ml-[0.036em] block text-[length:var(--number)] leading-[0.77] font-[640] tracking-[-0.055em]">{views}</motion.b>
        <span className="mt-2.5 block text-body lg:mt-2">{growth.label}</span>
      </figcaption>

      <div className="relative h-[calc(var(--hill)+var(--ground))] overflow-x-clip">
        <div className="absolute inset-x-0 bottom-0 h-(--ground) bg-apricot text-small">
          <span className="absolute top-3 left-gut">Reel 1</span>
          <span style={{ left: `${(TAKE_OVER / COUNT) * 100}%` }} className="absolute top-0 border-l-2 border-ink pt-3 pl-2 font-semibold whitespace-nowrap">
            Reel 100, I take over
          </span>
          <span className="absolute top-3 right-gut">Reel 475</span>
        </div>

        {/* Where it all ends up, faint, so the line climbs towards something */}
        <svg aria-hidden viewBox={`0 0 ${COUNT} 100`} preserveAspectRatio="none" className="absolute bottom-(--ground) left-0 h-(--hill) w-full">
          <path d={hill} className="fill-apricot/25" />
        </svg>

        {milestones.map(({ clip, left, views, foot }) => {
          const shown = milestones.filter((other) => other.left <= left).length <= seen;
          return (
            <div
              key={clip}
              style={{ left: `${(left / COUNT) * 100}%`, width: `${CLIP * 100}%`, bottom: `calc(var(--ground) + var(--hill) * ${foot})` }}
              className={cn("absolute max-lg:hidden", !shown && "invisible")}
            >
              <p className="pb-1.5 text-small font-semibold whitespace-nowrap">
                <Figures>{views}</Figures>
              </p>
              <Loop name={clip} active={shown} label="Clip from an Astro Soonia reel" className="aspect-9/16 w-full bg-transparent object-cover" />
            </div>
          );
        })}
        <div
          role="img"
          aria-label="Line of total views across 475 reels. Almost flat for the first 100 reels, at 197 thousand. After December 2025 it climbs to 217.8 million."
          className="absolute inset-0"
        >
          <motion.div style={{ x: cover }} className="absolute right-0 bottom-(--ground) -left-1 h-(--hill) overflow-x-clip">
            <motion.svg
              style={{ x: hold }}
              viewBox={`0 0 ${COUNT} 100`}
              preserveAspectRatio="none"
              className="absolute top-0 left-1 h-full w-[calc(100%-4px)] overflow-visible"
            >
              <path d={hill} className="fill-apricot" />
              <path d={line} fill="none" strokeWidth={3} strokeLinejoin="round" vectorEffect="non-scaling-stroke" className="stroke-ink" />
            </motion.svg>
          </motion.div>
        </div>

        {picked && <Tip reel={picked} />}
        {/* A real slider lies over the chart: hover, drag, tap or use the arrow keys */}
        <input
          data-needs-js
          type="range"
          min={1}
          max={COUNT}
          value={picked ?? COUNT}
          aria-label={LOOK_UP}
          aria-valuetext={`Reel ${picked ?? COUNT}, ${told(picked ?? COUNT).join(", ")}`}
          onChange={(event) => setPicked(Number(event.target.value))}
          onFocus={() => setPicked((reel) => reel ?? COUNT)}
          onBlur={() => setPicked(null)}
          onPointerDown={point}
          onPointerMove={point}
          onPointerLeave={({ pointerType }) => pointerType === "mouse" && setPicked(null)}
          className="absolute inset-0 z-10 size-full cursor-crosshair touch-pan-y appearance-none opacity-0 [&::-webkit-slider-thumb]:w-px [&::-webkit-slider-thumb]:appearance-none"
        />
        {/* The clips lie behind the hill, so what you press lies over the chart, on the part that shows */}
        {milestones.map(({ clip, left, views, foot }) => (
          <WatchLink
            key={clip}
            film={reelFilm(reelOf(clip))}
            aria-label={`Play the reel with ${views}`}
            style={{
              left: `${(left / COUNT) * 100}%`,
              width: `${CLIP * 100}%`,
              bottom: `calc(var(--ground) + var(--hill) * ${foot} + ${CLIP * 100 * (16 / 9) * 0.4}cqw)`,
              height: `${CLIP * 100 * (16 / 9) * 0.6}cqw`,
            }}
            className={cn("group absolute z-20 max-lg:hidden", milestones.filter((other) => other.left <= left).length > seen && "invisible")}
          >
            <PlayMark />
          </WatchLink>
        ))}
      </div>
    </motion.figure>
  );
}

/** Says that a clip can be played */
function PlayMark() {
  return (
    <span className="absolute top-2 left-2 grid size-8 place-items-center rounded-control bg-apricot text-ink transition-colors duration-150 group-hover:bg-milk">
      <Play aria-hidden className="size-3.5" fill="currentColor" strokeWidth={0} />
    </span>
  );
}

/** What the chart says about one reel: its own views, and its day */
const told = (reel: number) => [`${shortNumber(reels[reel - 1].views)} views`, formatDate(reels[reel - 1].date)];

/** The readout stands at the foot of the chart, under the point it reads, so it never covers a face or the total */
function Tip({ reel }: { reel: number }) {
  const [views, day] = told(reel);
  const share = reel / COUNT;
  const height = `calc(var(--ground) + var(--hill) * ${heightAt(reel)})`;
  return (
    <>
      <span
        style={{ left: `${share * 100}%`, height: `calc(var(--hill) * ${heightAt(reel)})` }}
        className="pointer-events-none absolute bottom-(--ground) z-30 -ml-px w-0.5 bg-ink"
      />
      <span
        style={{ left: `${share * 100}%`, bottom: height }}
        className="pointer-events-none absolute z-30 -mb-[7px] -ml-[7px] size-3.5 rounded-full bg-ink"
      />
      <span
        style={{ translate: `clamp(var(--gut), ${share * 100}cqw - 50%, 100cqw - var(--gut) - 100%)` }}
        className="pointer-events-none absolute bottom-[calc(var(--ground)+14px)] left-0 z-30 bg-ink px-3 py-2 text-small whitespace-nowrap text-milk"
      >
        <b className="block font-semibold">
          <Figures>{views}</Figures>
        </b>
        {day}
      </span>
    </>
  );
}
