"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";

export function CountUpStat({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(() => zeroed(value));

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
    const controls = animate(0, target, {
      duration: prefersReducedMotion ? 0 : 1.4,
      ease: "easeOut",
      onUpdate(latest) {
        const rounded = Math.round(latest);
        setDisplay(value.replace(match[0], rounded.toLocaleString("en-IN")));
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
