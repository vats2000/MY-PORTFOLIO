import Image from "next/image";
import ayush from "@/assets/ayush.webp";
import { Figures } from "@/components/figures";
import { Loop } from "@/components/loop";
import { ButtonLink } from "@/components/ui/button";
import { facts, profile, results } from "@/content/portfolio";

/**
 * One roll of studio paper: he stands on the left of it, everything about him is set on the right.
 * `--name` is the size of the name. The column beside the portrait is exactly as wide as the word "Ayush".
 */
export function Hero() {
  const [first, last] = profile.name.split(" ");
  return (
    <section
      aria-label="Introduction"
      className="relative isolate overflow-clip bg-ink text-milk [--reel:calc(var(--name)*0.62)] [--name:min(calc((100vw-2*var(--gut))/2.81),26svh)] lg:h-[clamp(580px,100svh-var(--bar),1040px)] lg:bg-apricot lg:text-ink lg:[--col:calc(var(--name)*2.809)] lg:[--name:min(16.2vw,calc(40svh-130px),18.5rem)]"
    >
      {/* The set: paper, light, portrait */}
      <div className="relative h-[clamp(240px,calc(62svh-96px),600px)] overflow-clip bg-apricot lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[calc(100%-var(--gut)-var(--col))] lg:overflow-visible lg:bg-transparent">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(closest-side,var(--color-apricot-lit),transparent)] lg:inset-y-[2%]" />
        <Image
          src={ayush}
          alt="Ayush Vats, in a black shirt with his arms folded, looking at the camera"
          preload
          sizes="(min-width: 56.25rem) 56vw, 125vw"
          className="absolute -bottom-[16%] left-1/2 h-[112%] w-auto max-w-none -translate-x-1/2 origin-[50%_32%] drop-shadow-[-20px_10px_24px_#7a340033] motion-safe:animate-cuts lg:right-[clamp(20px,2vw,40px)] lg:-bottom-[0.5%] lg:left-auto lg:h-[min(96%,60vw)] lg:translate-x-0"
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-ink to-transparent lg:hidden" />
      </div>

      <div className="relative -mt-[calc(var(--name)*0.98)] px-gut pb-12 lg:absolute lg:inset-y-0 lg:right-(--gut) lg:mt-0 lg:flex lg:w-(--col) lg:flex-col lg:p-0 lg:pt-[clamp(20px,3.2svh,40px)] lg:pb-[clamp(28px,4.6svh,52px)] lg:motion-safe:animate-titles">
        <h1 className="relative -ml-[0.018em] text-[length:var(--name)] leading-[0.79] font-[640] tracking-[-0.055em]">
          {/* The gap after the A keeps the tail of the y off the V below it */}
          <span className="tracking-[-0.028em]">{first[0]}</span>
          {first.slice(1)} <span className="block">{last}</span>
        </h1>

        {/* Eight of his cuts, playing in the space beside "Vats" */}
        <div className="absolute top-[calc(var(--name)*0.925)] right-gut w-(--reel) lg:top-[calc(clamp(20px,3.2svh,40px)+var(--name)*0.925)] lg:right-0">
          <a href="#reels" aria-label="My edits, watch the reels" className="block">
            <Loop name="my-edits" className="aspect-9/16 w-full object-cover" />
            <p className="mt-1.5 text-small leading-tight font-semibold">My edits</p>
          </a>
        </div>

        <div className="mt-6 lg:mt-[clamp(18px,2.8svh,32px)]">
          <p className="w-[calc(100%-var(--reel)-20px)] text-lead font-medium lg:w-[calc(100%-var(--reel)-28px)] lg:text-[length:min(1.75vw,2.75svh,1.875rem)]">
            {profile.intro}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 max-[23.5rem]:gap-x-4 lg:mt-[clamp(16px,2.6svh,28px)]">
            <ButtonLink href="#reels" className="max-[23.5rem]:px-4.5 max-lg:bg-apricot max-lg:text-ink max-lg:hover:bg-apricot-lit">
              Watch the reels
            </ButtonLink>
            <a href="#contact" className="link py-2 font-semibold">
              Contact Ayush
            </a>
          </div>
        </div>

        <div className="mt-10 lg:mt-auto lg:pt-3">
          <ul className="flex flex-wrap gap-x-8 gap-y-5 lg:flex-nowrap lg:gap-x-[calc(var(--col)*0.06)]">
            {results.map(({ from, to, what }) => (
              <li key={to}>
                <b className="block text-[length:clamp(2rem,9vw,3rem)] leading-none font-[640] tracking-[-0.045em] whitespace-nowrap lg:text-[length:calc(var(--col)*0.069)]">
                  {from} to <Figures>{to}</Figures>
                </b>
                <span className="mt-1.5 block font-medium lg:mt-1 lg:text-[length:clamp(0.9375rem,calc(var(--col)*0.027),1.1875rem)] lg:whitespace-nowrap">
                  {what}
                </span>
              </li>
            ))}
          </ul>
          <dl className="mt-6 grid grid-cols-[4.6em_1fr] gap-y-1 lg:mt-[clamp(10px,2.4svh,26px)] lg:gap-y-0 lg:text-[length:clamp(0.9375rem,calc(var(--col)*0.026),1.125rem)] lg:leading-[1.55]">
            {facts.map(({ label, text }) => (
              <div key={label} className="contents">
                <dt className="opacity-75">{label}</dt>
                <dd className="font-semibold">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
