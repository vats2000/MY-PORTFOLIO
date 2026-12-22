"use client";

import { Pause, Play } from "lucide-react";
import { PageLine } from "@/components/page-line";
import { usePlayback } from "@/components/playback";
import { nav, profile } from "@/content/portfolio";

const square = "grid size-11 place-items-center rounded-control transition-colors duration-150 hover:bg-ink hover:text-milk";

export function SiteHeader() {
  const { paused, setPaused } = usePlayback();
  const Icon = paused ? Play : Pause;
  const hideMenu = () => document.getElementById("menu")?.hidePopover();

  return (
    <header className="sticky top-0 z-30 flex h-bar items-center justify-between bg-apricot px-gut">
      <a href="#main" className="py-2.5 text-[1.125rem] font-bold tracking-[-0.02em]">
        {profile.name}
      </a>
      <div className="flex items-center">
        <nav aria-label="Sections" className="hidden gap-1 xl:flex">
          {nav.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className="link px-3 py-2.5 font-medium [&:not(:hover)]:no-underline">
              {label}
            </a>
          ))}
          <a href={profile.resume} className="link px-3 py-2.5 font-medium">
            Resume
          </a>
        </nav>
        <a href="#contact" className="link px-3 py-2.5 font-semibold xl:hidden">
          Contact
        </a>
        <button
          data-needs-js
          type="button"
          className={`${square} xl:-mr-3 xl:ml-3`}
          aria-label={paused ? "Play all videos" : "Pause all videos"}
          onClick={() => setPaused(!paused)}
        >
          <Icon aria-hidden className="size-4.5" fill="currentColor" strokeWidth={0} />
        </button>
        <button type="button" popoverTarget="menu" aria-label="Menu" className={`menu-button ${square} -mr-3 content-center gap-[7px] xl:hidden`}>
          <span className="h-0.5 w-5.5 bg-current" />
          <span className="h-0.5 w-5.5 bg-current" />
        </button>
      </div>
      <div
        id="menu"
        popover="auto"
        className="on-ink fixed inset-[60px_0_auto] m-0 h-[calc(100dvh-60px)] w-auto overflow-y-auto border-0 bg-ink px-gut pt-[4svh] pb-8 text-milk"
      >
        <nav aria-label="Menu" className="flex min-h-full flex-col">
          {nav.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={hideMenu}
              className="block py-[1.3svh] text-[min(14vw,8.4svh,5rem)] leading-none font-semibold tracking-[-0.05em]"
            >
              {label}
            </a>
          ))}
          <a href={profile.resume} className="link mt-auto self-start py-2 text-lead font-medium text-apricot">
            Resume (PDF)
          </a>
        </nav>
      </div>
      <PageLine />
    </header>
  );
}
