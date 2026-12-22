"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useState } from "react";

/** The page as an edit: one block for every section, as wide as the section is long, filled up to where you are. */
export function PageLine() {
  const [lengths, setLengths] = useState<number[]>([]);
  const { scrollYProgress } = useScroll();
  const clipPath = useTransform(scrollYProgress, (read) => `inset(0 ${(1 - read) * 100}% 0 0)`);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("main > section, footer > section");
    const watcher = new ResizeObserver(() => setLengths(Array.from(sections, (section) => section.offsetHeight)));
    sections.forEach((section) => watcher.observe(section));
    return () => watcher.disconnect();
  }, []);

  const blocks = lengths.map((length, i) => <span key={i} style={{ flexGrow: length }} className="basis-0 bg-ink" />);
  return (
    <div aria-hidden className="absolute inset-x-0 bottom-0 h-[5px]">
      <div className="absolute inset-0 flex gap-[2px] opacity-20">{blocks}</div>
      <motion.div style={{ clipPath }} className="absolute inset-0 flex gap-[2px]">
        {blocks}
      </motion.div>
    </div>
  );
}
