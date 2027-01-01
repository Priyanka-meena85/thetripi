"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";

/** One easing for every reveal on the site: fast start, long soft landing. */
export const EASE_OUT_SOFT = [0.22, 1, 0.36, 1] as const;

export function ScrollReveal({
  children,
  delay = 0,
  y = 16,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  const variants: Variants = prefersReducedMotion
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y },
        show: {
          opacity: 1,
          y: 0,
          // Capped delay: content far down a grid never waits long to become readable.
          transition: { duration: 0.7, delay: Math.min(delay, 0.24), ease: EASE_OUT_SOFT },
        },
      };

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      // Start revealing just before the block enters, so fast scrolling never lands on blank space.
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}
