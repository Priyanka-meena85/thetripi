"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";

export function CountUpStat({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });
  const prefersReducedMotion = useReducedMotion();
  // Server HTML carries the real figure (crawlers, no-JS, screen readers); the client
  // drops to zero before the hero's entrance reveal and counts back up when in view.
  const [display, setDisplay] = useState(value);
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (prefersReducedMotion || armed) return;
    const id = requestAnimationFrame(() => {
      setArmed(true);
      if (!isInView) setDisplay(zeroed(value));
    });
    return () => cancelAnimationFrame(id);
  }, [prefersReducedMotion, armed, isInView, value]);

  useEffect(() => {
    if (!isInView) return;
    const match = value.match(/[\d,]+(\.\d+)?/);
    if (!match) {
      const controls = animate(0, 0, {
        duration: 0,
        onUpdate() {
          setDisplay(value);
        },
      });
      return () => controls.stop();
    }
    const target = Number(match[0].replace(/,/g, ""));
    if (Number.isNaN(target)) return;
    // Keep the source's decimals: "4.9★" must end on 4.9, not round up to 5.
    const decimals = match[1] ? match[1].length - 1 : 0;
    const fmt = (n: number) =>
      n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    const controls = animate(0, target, {
      duration: prefersReducedMotion ? 0 : 1.4,
      ease: "easeOut",
      onUpdate(latest) {
        setDisplay(value.replace(match[0], fmt(latest)));
      },
      onComplete() {
        setDisplay(value);
      },
    });
    return () => controls.stop();
  }, [isInView, prefersReducedMotion, value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

function zeroed(value: string) {
  const match = value.match(/[\d,]+(\.\d+)?/);
  if (!match) return value;
  return value.replace(match[0], "0");
}
