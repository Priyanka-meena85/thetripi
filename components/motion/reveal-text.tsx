"use client";

import { m } from "framer-motion";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";
import { EASE_OUT_SOFT } from "@/components/shared/scroll-reveal";

/**
 * Heading words rise out of a mask, one after another, the first time the heading scrolls in.
 * Screen readers get the plain sentence.
 */
export function RevealText({ text, className }: { text: string; className?: string }) {
  const reduced = useReducedMotion();
  const words = text.split(" ");
  if (reduced) return <span className={className}>{text}</span>;
  return (
    <m.span
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ staggerChildren: 0.05 }}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <m.span
            className="inline-block"
            variants={{ hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 0.7, ease: EASE_OUT_SOFT } } }}
          >
            {w}
            {i < words.length - 1 ? "\u00a0" : ""}
          </m.span>
        </span>
      ))}
    </m.span>
  );
}
