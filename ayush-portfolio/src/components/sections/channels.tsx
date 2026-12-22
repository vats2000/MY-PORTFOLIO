import type { CSSProperties } from "react";
import { Figures } from "@/components/figures";
import { FromZero } from "@/components/from-zero";
import { Loop } from "@/components/loop";
import { external } from "@/components/ui/external";
import { channels, climb, formats, growth } from "@/content/portfolio";
import { cn } from "@/lib/cn";

const followers = (count: string) => parseInt(count);
const pages = [...channels].sort((a, b) => followers(b.count) - followers(a.count));
/** Width of a page next to the biggest one */
const share = (count: string) => `${((followers(count) / followers(pages[0].count)) * 100).toFixed(2)}%`;

const measures = {
  // Wide screens: one row, the columns in proportion. Tablets: the second row keeps the scale of the first.
  "--row": pages.map(({ count }) => `minmax(0,${followers(count)}fr)`).join(" "),
  "--second-row": `${share(pages[1].count)} ${share(pages[2].count)} minmax(0,1fr)`,
} as CSSProperties;

/**
 * Printed width of each number and the empty space before its first digit, in ems, measured from Mona Sans
 * at weight 640 and -0.055em. They let a number run from the left edge of its footage to the right edge exactly.
 */
const print: Record<string, { width: number; before: number }> = {
  "566K": { width: 2.369, before: 0.0424 },
  "280K": { width: 2.304, before: 0.0345 },
  "153K": { width: 2.112, before: 0.0235 },
};

const number = "block leading-[0.77] font-[640] tracking-[-0.055em] whitespace-nowrap";
const numberSize = (count: string) => ({ fontSize: `${100 / print[count].width}cqw`, marginLeft: `${-print[count].before}em` });

/** The page's ground shows through where a clip ends between two pixels */
const footage = "bg-transparent object-cover";
const underNumber = "mt-[clamp(10px,1.2vw,20px)]";

/** Three pages, each as wide as its following, and each number as large as its page. */
export function Channels() {
  return (
    <section id="channels" className="bg-apricot px-gut py-gap">
      <h2 className="max-w-[12.5em] text-title">{climb.title}</h2>

      <div
        style={measures}
        className="mt-[clamp(40px,5.4vw,96px)] grid grid-cols-1 sm:grid-cols-(--second-row) sm:gap-x-5 lg:grid-cols-(--row) lg:gap-x-[clamp(16px,1.7vw,32px)]"
      >
        <ul role="list" className="contents">
          {pages.map(({ href, count, name, where, note, clip }, i) => (
            <li
              key={href}
              style={{ "--share": share(count), "--column": i + 1 } as CSSProperties}
              className={cn(
                "grid lg:col-start-(--column) lg:row-start-1 lg:row-span-4 lg:grid-rows-subgrid",
                i === 0
                  ? "grid-cols-1 sm:col-span-3 lg:col-span-1"
                  : "mt-14 grid-cols-[var(--share)_minmax(0,1fr)] gap-x-5 sm:row-start-2 sm:row-span-3 sm:grid-cols-1 sm:grid-rows-subgrid lg:mt-0",
              )}
            >
              <p className="@container self-end">
                {/* The one page he started himself grows from 0 */}
                {i === 0 ? (
                  <FromZero count={count} style={numberSize(count)} className={number} />
                ) : (
                  <b style={numberSize(count)} className={number}>
                    {count}
                  </b>
                )}
              </p>

              {i === 0 ? (
                <div className={cn(underNumber, "grid grid-cols-3")}>
                  {climb.clips.map((clip) => (
                    <Loop key={clip} name={clip} label="Clip from a Kundli Se Kismat reel" className={cn(footage, "aspect-9/16 w-full")} />
                  ))}
                </div>
              ) : (
                // One height for the whole row: the last page's own on tablets, the big page's on wide screens
                <div className={cn(underNumber, "relative col-start-1 aspect-9/16", i === 1 ? "sm:aspect-auto" : "lg:aspect-auto")}>
                  <Loop
                    name={clip}
                    width={720}
                    height={1280}
                    label={`Clip from an ${name} reel`}
                    className={cn(footage, "absolute inset-0 size-full object-[50%_45%]")}
                  />
                </div>
              )}

              <div
                className={
                  i === 0 ? "mt-6 grid gap-y-7 sm:grid-cols-3 lg:mt-7" : "mt-[clamp(10px,1.2vw,20px)] max-sm:col-start-2 max-sm:row-start-2 sm:mt-6 lg:mt-7"
                }
              >
                <div className={cn(i === 0 && "sm:pr-6")}>
                  <h3 className="text-name sm:[&>span]:block">
                    {name.slice(0, name.lastIndexOf(" "))} <span>{name.slice(name.lastIndexOf(" ") + 1)}</span>
                  </h3>
                  <p className="mt-3 font-semibold [&>span]:inline-block sm:[&>span]:block">
                    {where.split(" on ")[0]} <span>on {where.split(" on ")[1]}</span>
                  </p>
                  <p className="mt-1">
                    <Figures>{note}</Figures>
                  </p>
                  <a href={href} {...external} className="link mt-1 inline-block py-2.5 font-semibold">
                    Open page
                    <span className="sr-only">
                      , {name}, {where}
                    </span>
                  </a>
                </div>
                {i === 0 && (
                  <div className="sm:col-span-2">
                    <p className="text-lead">
                      <Figures>{climb.body}</Figures>
                    </p>
                    <p className="mt-6 font-semibold">{formats.title}</p>
                    <p className="max-w-[27em]">
                      {formats.names} <Figures>{formats.note}</Figures>
                    </p>
                  </div>
                )}
              </div>

              {i === 0 && <p className="mt-10 text-name lg:mt-[clamp(40px,5vw,88px)]">{climb.quote}</p>}
            </li>
          ))}
        </ul>
        <p className="mt-14 text-name sm:col-span-3 lg:col-span-2 lg:col-start-2 lg:row-start-4 lg:mt-[clamp(40px,5vw,88px)]">{growth.deals}</p>
      </div>
    </section>
  );
}
