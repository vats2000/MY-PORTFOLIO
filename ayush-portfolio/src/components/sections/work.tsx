import Image from "next/image";
import type { ReactNode } from "react";
import carShots from "@/assets/car-shots.webp";
import goldPlated from "@/assets/silvish-gold.webp";
import ring from "@/assets/silvish-ring.webp";
import roseGold from "@/assets/silvish-rose.webp";
import fineSilver from "@/assets/silvish-silver.webp";
import { WatchButton, WatchLink } from "@/components/film-player";
import { Loop } from "@/components/loop";
import { SheetFrame } from "@/components/sheet-frame";
import { edits } from "@/content/edits";
import { work, type Film } from "@/content/portfolio";
import { cn } from "@/lib/cn";

const { car, farm, long, silvish } = work;
const cards = [
  { image: fineSilver, name: "Fine Silver" },
  { image: roseGold, name: "Rose Gold" },
  { image: goldPlated, name: "Gold Plated" },
];

/** Name, note and the button that plays the film */
function Words({ name, note, film, children, className }: { name: string; note: string; film: Film; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h3 className="-mt-[0.12em] text-name">{name}</h3>
      <p className="mt-3 max-w-[27em]">{note}</p>
      <WatchButton film={film} className="mt-5">
        {children}
      </WatchButton>
    </div>
  );
}

/** The whole car film to scale. The twelve quick shots are the crowd of slivers near the start. */
function CarEdit() {
  const { length, marks } = edits[car.film.src];
  const starts = [0, ...marks];
  const first = car.shots[0].at;
  const last = car.shots[car.shots.length - 1].at;
  return (
    <div aria-hidden className="mt-0.75 flex h-6 gap-px lg:h-9 lg:gap-0.5">
      {starts.map((start, i) => (
        <span
          key={start}
          style={{ flexGrow: (starts[i + 1] ?? length) - start }}
          className={cn("min-w-0 basis-0", start >= first && start <= last ? "bg-ink" : "bg-apricot")}
        />
      ))}
    </div>
  );
}

/**
 * Every picture is upright 9:16, so the spread is a sheet of 9:16 cells: a shot takes one, the second clip two by two, the film three by three.
 * On a wide window that is ten cells by three, and the words fill the five that are left.
 */
function CarFilm() {
  return (
    <>
      <article
        data-film-panel
        className="grid grid-cols-4 gap-0.75 sm:grid-cols-7 min-[68.75rem]:aspect-15/8 min-[68.75rem]:grid-cols-10 min-[68.75rem]:grid-rows-[repeat(3,minmax(auto,1fr))]"
      >
        <div className="relative col-span-full max-sm:aspect-9/16 sm:col-[5/-1] sm:row-[2/5] min-[68.75rem]:col-[8/-1] min-[68.75rem]:row-[1/4]">
          <Loop
            data-film-clip
            name="w-car2"
            width={720}
            height={1280}
            label="The One Click Drive car film, inside the car"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
        <Words
          {...car}
          className="col-span-full px-gut pt-5 pb-9 sm:row-start-1 sm:pt-3 min-[68.75rem]:pt-0 min-[68.75rem]:col-[1/6] min-[68.75rem]:self-end min-[68.75rem]:pr-6 min-[68.75rem]:pb-7"
        >
          Watch the film
        </Words>
        <div className="relative col-span-2 row-span-2 sm:max-[68.74rem]:hidden min-[68.75rem]:col-[6/8] min-[68.75rem]:row-[1/3]">
          <Loop name="w-car" width={720} height={1280} label="The same film, outside the car" className="absolute inset-0 size-full object-cover" />
        </div>
        <ul aria-label="The twelve shots" className="contents">
          {car.shots.map(({ at, name }, i) => (
            <li key={at}>
              <WatchLink film={car.film} at={at} aria-label={`${name}, play the film from here`} className="group relative block h-full focus-visible:z-1">
                {/* Printed in ink on his paper until you point at one, so the film beside them holds the colour */}
                <SheetFrame
                  sheet={carShots}
                  frames={car.shots.length}
                  index={i}
                  className="aspect-9/16 bg-apricot group-hover:[&_img]:mix-blend-normal group-hover:[&_img]:filter-none group-focus-visible:[&_img]:mix-blend-normal group-focus-visible:[&_img]:filter-none group-active:[&_img]:mix-blend-normal group-active:[&_img]:filter-none min-[68.75rem]:aspect-auto min-[68.75rem]:h-full [&_img]:mix-blend-multiply [&_img]:brightness-[1.7] [&_img]:contrast-[1.15] [&_img]:grayscale"
                />
                <span
                  aria-hidden
                  className="absolute bottom-0 left-0 bg-ink px-2 py-1 text-small text-milk opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100"
                >
                  {name}
                </span>
              </WatchLink>
            </li>
          ))}
        </ul>
      </article>
      <CarEdit />
    </>
  );
}

export function Work() {
  return (
    <section id="work" className="overflow-x-clip bg-milk pt-gap pb-[calc(var(--gap)*0.6)] text-ink">
      {/* Sized so the line, or on a phone its longer word, runs from edge to edge */}
      <h2 className="-ml-[0.035em] px-gut pb-[clamp(28px,3.6vw,64px)] text-[length:calc((100vw-2*var(--gut))/4.06)] leading-[0.84] font-[640] tracking-[-0.055em] sm:-ml-[0.056em] sm:text-[length:calc((100vw-2*var(--gut))/7.83)]">
        Not only <span className="max-sm:block">astrology</span>
      </h2>

      <CarFilm />

      {/* Words right of the wide film, then left of the smaller one, whose left edge is the middle of the page */}
      <article data-film-panel className="mt-gap lg:grid lg:grid-cols-[69vw_minmax(0,1fr)] min-[75rem]:grid-cols-[min(76vw,1600px)_minmax(0,1fr)]">
        <Loop
          data-film-clip
          name="longform"
          width={1280}
          height={720}
          label="Long-form video for Pandit Pradeep Mishra"
          className="aspect-video w-full object-cover"
        />
        <Words {...long} className="px-gut pt-5 lg:pt-0 lg:pl-7">
          Watch a minute of it
        </Words>
      </article>
      <article data-film-panel className="mt-gap flex flex-col max-lg:pl-[16vw] lg:mt-[calc(var(--gap)*0.8)] lg:grid lg:grid-cols-2">
        <Loop
          data-film-clip
          name="kisan-shakti"
          width={1280}
          height={720}
          label="AI product film for the Kisan Shakti chaff cutter"
          className="aspect-video w-full object-cover lg:order-1 lg:w-[calc(100%-var(--gut))]"
        />
        <Words {...farm} className="pt-5 pr-gut lg:self-end lg:pr-7 lg:pl-gut">
          Watch the film
        </Words>
      </article>

      {/* One row at one height: the envelope artwork and the pictures of the three shop cards, each as wide as its own shape */}
      <article className="px-gut pt-[calc(var(--gap)*1.2)] pb-gap">
        <div className="lg:flex lg:items-baseline lg:gap-x-[clamp(28px,3.6vw,64px)]">
          <h3 className="text-name">{silvish.name}</h3>
          <p className="mt-3 max-w-[27em] lg:mt-0 lg:max-w-none">{silvish.note}</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-x-[3px] gap-y-5 lg:mt-[clamp(20px,2.2vw,40px)] lg:flex-nowrap">
          <figure className="w-full lg:w-0 lg:grow-[1.3414]">
            <Image
              src={ring}
              alt="Gold ring set with stones on a navy plinth"
              sizes="(min-width: 56.25rem) 29vw, 100vw"
              className="aspect-1988/1482 w-full object-cover object-left"
            />
            <figcaption className="mt-2 text-small font-semibold">Gift envelope</figcaption>
          </figure>
          {cards.map(({ image, name }) => (
            <figure key={name} className="w-0 grow lg:grow-[1.0333]">
              <Image
                src={image}
                alt={`${name} ring, from its shop card`}
                sizes="(min-width: 56.25rem) 23vw, 33vw"
                className="aspect-558/540 w-full object-cover"
              />
              <figcaption className="mt-2 text-small font-semibold">{name}</figcaption>
            </figure>
          ))}
        </div>
      </article>
    </section>
  );
}
