import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const looks = {
  ink: "bg-ink text-milk hover:bg-ink-lit",
  apricot: "bg-apricot text-ink hover:bg-apricot-lit",
};

type Style = { look?: keyof typeof looks; small?: boolean };

const button = ({ look = "ink", small }: Style, className?: string) =>
  cn(
    "inline-flex items-center justify-center gap-2 rounded-control font-semibold leading-tight whitespace-nowrap transition-[background-color,scale] duration-150 ease-out active:scale-[0.97]",
    small ? "min-h-11 px-4.5 text-base" : "min-h-13 px-6",
    looks[look],
    className,
  );

export function Button({ look, small, className, ...props }: ComponentProps<"button"> & Style) {
  return <button type="button" className={button({ look, small }, className)} {...props} />;
}

export function ButtonLink({ look, small, className, ...props }: ComponentProps<"a"> & Style) {
  return <a className={button({ look, small }, className)} {...props} />;
}
