"use client";

import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useTransform } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useMedia } from "@/lib/use-media";

/** A count drawn to scale from nothing: it grows as large as it is, once, when it comes into view. The server sends the finished number. */
export function FromZero({ count, style, className }: { count: string; style?: CSSProperties; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const calm = useMedia("(prefers-reduced-motion: reduce)");
  const total = parseInt(count);
  const [now, setNow] = useState(total);
  const grown = useMotionValue(1);
  // Never quite nothing, so the 0 it starts from can be read
  const scale = useTransform(grown, (part) => 0.16 + 0.84 * part);
  useMotionValueEvent(grown, "change", (part) => setNow(Math.round(total * part)));

  useEffect(() => {
    if (calm) return grown.set(1);
    if (!seen) return grown.set(0);
    const growth = animate(grown, 1, { duration: 1.5, delay: 0.25, ease: [0.5, 0, 0.1, 1] });
    return () => growth.stop();
  }, [calm, grown, seen]);

  return (
    <b ref={ref} style={style} className={className}>
      <span className="sr-only">{count}</span>
      <motion.span aria-hidden style={{ scale }} className="block origin-bottom-left">
        {now ? `${now}K` : "0"}
      </motion.span>
    </b>
  );
}
