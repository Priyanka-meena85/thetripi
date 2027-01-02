"use client";

import { useRef, useState } from "react";
import { m, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";
import { cn } from "@/lib/utils";

type Day = { day: number; title: string; description: string };

/**
 * The day-by-day plan as a route: a rail down the left that fills from navy to orange as you read,
 * and each day's marker lights up when the line reaches it. Under reduced motion the rail is simply full.
 */
export function ItineraryTimeline({ days }: { days: Day[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const [reached, setReached] = useState(0);

  useMotionValueEvent(progress, "change", (v) => {
    const n = Math.min(days.length, Math.floor(v * days.length + 0.35));
    if (n !== reached) setReached(n);
  });

  const lit = (i: number) => reduced || i < reached;

  return (
    <div ref={ref} className="relative mt-3 rounded-2xl bg-white py-2 pr-5 pl-12 shadow-sm ring-1 ring-foreground/10">
      {/* The rail, and the part of it that has been "travelled". */}
      <div aria-hidden className="absolute top-7 bottom-7 left-[1.375rem] w-0.5 rounded-full bg-border" />
      <m.div
        aria-hidden
        className="absolute top-7 bottom-7 left-[1.375rem] w-0.5 origin-top rounded-full bg-gradient-to-b from-navy to-brand-orange"
        style={{ scaleY: reduced ? 1 : progress }}
      />
      <Accordion className="divide-y divide-border">
        {days.map((day, i) => (
          <AccordionItem key={day.day} value={`day-${day.day}`} className="relative">
            <span
              aria-hidden
              className={cn(
                "absolute top-[0.78rem] -left-[2.15rem] flex size-5 items-center justify-center rounded-full border-2 bg-white text-[10px] font-bold transition-colors duration-300",
                lit(i) ? "border-brand-orange text-brand-orange" : "border-border text-muted-foreground"
              )}
            >
              {day.day}
            </span>
            <AccordionTrigger>
              Day {day.day}: {day.title}
            </AccordionTrigger>
            <AccordionContent>{day.description}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
