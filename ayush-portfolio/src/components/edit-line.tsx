import { edits } from "@/content/edits";
import { cn } from "@/lib/cn";

/** A film drawn as its own edit: one block for every shot, as wide as the shot is long. */
export function EditLine({ film, current, className }: { film: string; current?: number; className?: string }) {
  const { length, marks } = edits[film];
  const starts = [0, ...marks];
  return (
    <span aria-hidden className={cn("flex h-3 gap-[2px]", className)}>
      {starts.map((start, i) => (
        <span
          key={start}
          style={{ flexGrow: (starts[i + 1] ?? length) - start }}
          className={cn("min-w-0 basis-0 bg-current transition-opacity duration-200", i === current ? "opacity-100" : "opacity-35")}
        />
      ))}
    </span>
  );
}
