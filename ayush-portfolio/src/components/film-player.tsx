"use client";

import { X } from "lucide-react";
import { Dialog } from "radix-ui";
import { createContext, use, useRef, useState, type ComponentProps, type MouseEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { EditLine } from "@/components/edit-line";
import { Button, ButtonLink } from "@/components/ui/button";
import { external } from "@/components/ui/external";
import type { Film } from "@/content/portfolio";
import { edits } from "@/content/edits";
import { useCalm } from "@/lib/use-media";

type Request = { film: Film; at: number };
type Open = (request: Request, trigger: HTMLElement) => void;

const FilmContext = createContext<Open>(() => {});

/** Holds the one dialog that plays whole films, so every section can open it. */
export function FilmPlayer({ children }: { children: ReactNode }) {
  const calm = useCalm();
  const trigger = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const [request, setRequest] = useState<Request | null>(null);

  const play: Open = (next, from) => {
    trigger.current = from;
    const show = () =>
      flushSync(() => {
        setRequest(next);
        setOpen(true);
      });
    // The clip on the page grows into the player, where the browser can do it
    const clip = from.closest("[data-film-panel]")?.querySelector<HTMLElement>("[data-film-clip]");
    if (calm || !clip || !("startViewTransition" in document)) return show();
    clip.style.setProperty("view-transition-name", "film");
    document.startViewTransition(() => {
      clip.style.removeProperty("view-transition-name");
      show();
    });
  };

  return (
    <FilmContext value={play}>
      {children}
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="veil-in fixed inset-0 z-50 bg-ink/96" />
          <Dialog.Content
            aria-describedby={undefined}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              trigger.current?.focus({ preventScroll: true });
            }}
            className="on-ink fixed inset-0 z-50 grid place-items-center overflow-auto p-4 text-milk"
            onClick={(event) => event.target === event.currentTarget && setOpen(false)}
          >
            {request && <Screen key={`${request.film.src}-${request.at}`} {...request} />}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </FilmContext>
  );
}

function Screen({ film, at }: Request) {
  const video = useRef<HTMLVideoElement>(null);
  const [shot, setShot] = useState(0);
  const { marks } = edits[film.edit ?? film.src];
  return (
    <div style={{ width: `min(100%, 1200px, calc((100svh - 150px) * ${film.width / film.height}))` }}>
      <div className="flex items-center justify-between gap-6 pb-3">
        <Dialog.Title className="text-[1.5rem] leading-none font-semibold tracking-[-0.03em]">{film.title}</Dialog.Title>
        <Dialog.Close asChild>
          <Button look="apricot" small>
            Close <X aria-hidden className="size-4" />
          </Button>
        </Dialog.Close>
      </div>
      <video
        ref={video}
        src={`/media/${film.src}.mp4`}
        poster={`/media/${film.src}.webp`}
        width={film.width}
        height={film.height}
        controls
        playsInline
        autoPlay
        aria-label={`${film.title}, with sound`}
        style={{ aspectRatio: `${film.width} / ${film.height}` }}
        className="h-auto w-full bg-ink-lit [view-transition-name:film]"
        onLoadedMetadata={() => {
          if (at && video.current) video.current.currentTime = at;
        }}
        onTimeUpdate={(event) => {
          const now = event.currentTarget.currentTime;
          setShot(marks.filter((mark) => mark <= now).length);
        }}
      />
      <EditLine film={film.edit ?? film.src} current={shot} className="mt-3 text-apricot" />
    </div>
  );
}

type WatchProps = { film: Film; at?: number } & Omit<ComponentProps<"a">, "href">;

function useWatch(film: Film, at: number) {
  const play = use(FilmContext);
  // Plain clicks open the player here; the link itself still goes to the original
  return (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    play({ film, at }, event.currentTarget);
  };
}

/** For a control that is not a link */
export const usePlayFilm = () => use(FilmContext);

export function WatchLink({ film, at = 0, ...props }: WatchProps) {
  return <a href={film.original} {...external} onClick={useWatch(film, at)} {...props} />;
}

export function WatchButton({ film, at = 0, ...props }: WatchProps & Pick<ComponentProps<typeof ButtonLink>, "look">) {
  return <ButtonLink small href={film.original} {...external} onClick={useWatch(film, at)} {...props} />;
}
