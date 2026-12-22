import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/button";
import { external } from "@/components/ui/external";
import { consulting, degree, jobs, profile, tools } from "@/content/portfolio";
import { cn } from "@/lib/cn";

/** Three columns, each as wide as the months it stands for, oldest on the left */
const toScale = {
  "--to-scale": jobs
    .map(({ months }) => `minmax(0,${months}fr)`)
    .reverse()
    .join(" "),
} as CSSProperties;
const longest = Math.max(...jobs.map(({ months }) => months));

/** At this size the empty space a letter carries on its left shows, so it is taken back: a T carries little, the others more */
const inset = (name: string) => (name.startsWith("T") ? 0.022 : 0.06);

/** Every company takes two lines, with its last word on the second, so the text under all three starts level */
function Company({ name }: { name: string }) {
  const last = name.lastIndexOf(" ");
  return (
    <h3 className="text-name lg:whitespace-nowrap lg:tracking-[-0.045em] lg:[font-stretch:95%]">
      {name.slice(0, last)} <span className="lg:block">{name.slice(last + 1)}</span>
    </h3>
  );
}

/** Newest first in the text and on a phone. On a wide window time runs left to right as one bar, drawn to scale. */
function Career() {
  return (
    <ol className="mt-[clamp(28px,3.6vw,60px)] grid gap-y-12 px-gut lg:grid-cols-(--to-scale) lg:gap-x-0.75">
      {jobs.map(({ when, from, company, role, note, months }, i) => (
        <li key={company} style={{ "--place": jobs.length - i, "--share": `${(months / longest) * 100}%` } as CSSProperties} className="lg:order-(--place)">
          <p aria-hidden className="mb-2.5 flex justify-between font-semibold max-lg:hidden">
            {from} {i === 0 && <span>Present</span>}
          </p>
          <span
            className={cn(
              "flex h-14 w-(--share) items-end px-3 pb-2.5 font-semibold whitespace-nowrap lg:h-[clamp(84px,7.5vw,132px)] lg:w-auto lg:px-4 lg:pb-3 lg:text-lead",
              i === 0 ? "bg-apricot" : "bg-ink text-milk",
            )}
          >
            {months} months
          </span>
          <p className="mt-3 lg:sr-only">{when}</p>
          <div className="mt-1.5 lg:mt-6">
            <Company name={company} />
            <p className="mt-4 max-w-[24em] font-semibold lg:pr-5">{role}</p>
            <p className="mt-2 max-w-[30em] text-ash lg:pr-5">{note}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Experience() {
  return (
    <section id="experience" style={toScale} className="bg-milk py-gap text-ink">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6 px-gut">
        <h2 className="text-title">Professional experience</h2>
        <ButtonLink href={profile.resume} small>
          Download resume
        </ButtonLink>
      </div>

      <Career />

      <div className="px-gut pt-gap">
        <h3 className="text-name">Consulting</h3>
        {/* Two names to a line, and the size is set so both lines run from edge to edge */}
        <ul className="mt-4 flex flex-col flex-wrap justify-between text-[length:calc((100vw-2*var(--gut))/6.2)] leading-[1.06] font-semibold tracking-[-0.05em] whitespace-nowrap sm:flex-row sm:text-[length:calc((100vw-2*var(--gut))/10.7)] lg:flex-nowrap lg:text-[length:calc((100vw-2*var(--gut))/22.6)]">
          {consulting.map(({ name, where, href }) => (
            <li key={name} style={{ marginLeft: `-${inset(name)}em` }}>
              {href ? (
                <a href={href} {...external} style={{ "--inset": `${inset(name)}em` } as CSSProperties} className="group relative inline-block">
                  {name}
                  <span
                    aria-hidden
                    className="absolute right-0 bottom-[0.02em] left-(--inset) h-[max(2px,0.03em)] origin-top bg-current transition-[scale] duration-150 ease-out group-hover:scale-y-200"
                  />
                </a>
              ) : (
                name
              )}
              {where && <span className="ml-[0.45em] text-lead tracking-[-0.018em]">{where}</span>}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-x-0.75 gap-y-10 px-gut pt-gap lg:grid-cols-(--to-scale)">
        <div>
          <h3 className="text-name">{degree.name}</h3>
          <p className="mt-3">
            {degree.place}, {degree.year}
          </p>
        </div>
        <dl className="grid gap-x-0.75 gap-y-7 sm:max-lg:grid-cols-2 lg:col-span-2 lg:grid-cols-subgrid">
          {tools.map(({ group, list }) => (
            <div key={group} className="pr-5">
              <dt className="font-semibold">{group}</dt>
              <dd className="mt-1 text-ash">{list}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
