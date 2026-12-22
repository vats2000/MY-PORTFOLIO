import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/cn";

type SheetFrameProps = { sheet: StaticImageData; frames: number; index: number; className?: string };

/** One frame out of a side-by-side sheet. The sheet is a single file and loads only when it comes near. */
export function SheetFrame({ sheet, frames, index, className }: SheetFrameProps) {
  return (
    <span className={cn("relative block overflow-hidden", className)}>
      <Image
        src={sheet}
        alt=""
        unoptimized
        draggable={false}
        style={{ width: `${frames * 100}%`, left: `${index * -100}%` }}
        className="absolute inset-y-0 h-full max-w-none"
      />
    </span>
  );
}
