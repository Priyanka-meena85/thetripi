"use client";

import { motion } from "framer-motion";
import { Search, CalendarCheck, PlaneTakeoff } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";

const STEPS = [
  { icon: Search, title: "Pick a trip", description: "Browse our group trips from Delhi, or tell us your dates and budget." },
  { icon: CalendarCheck, title: "Share dates & confirm", description: "Register to book your seat. Full payment is due 7 days before the trip begins." },
  { icon: PlaneTakeoff, title: "Travel", description: "Board in Delhi and travel with your trip captain." },
] as const;

export function HowItWorks() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading eyebrow="Simple by design" title="How It Works" align="center" className="mb-10" />
          <div className="relative grid gap-10 sm:grid-cols-3 sm:gap-8">
            <div
              aria-hidden
              className="absolute top-7 right-[16.5%] left-[16.5%] hidden h-0.5 overflow-hidden bg-border sm:block"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={prefersReducedMotion ? { duration: 0 } : { duration: 1, ease: "easeInOut", delay: 0.2 }}
                style={{ transformOrigin: "left" }}
                className="h-full bg-gradient-to-r from-brand-blue to-brand-orange"
              />
            </div>

            {STEPS.map(({ icon: Icon, title, description }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={
                  prefersReducedMotion ? { duration: 0 } : { duration: 0.5, delay: i * 0.15, ease: "easeOut" }
                }
                className="group relative z-10 flex flex-col items-center text-center"
              >
                <span className="relative flex size-14 items-center justify-center rounded-full bg-navy text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-brand-blue-dark">
                  <Icon className="size-6" />
                </span>
                <span className="absolute -top-2 left-1/2 flex size-6 -translate-x-[calc(50%-1.6rem)] items-center justify-center rounded-full bg-brand-orange-ink text-xs font-bold text-white shadow-sm">
                  {i + 1}
                </span>
                <h3 className="font-heading mt-4 text-base font-semibold text-navy">{title}</h3>
                <p className="mt-1 max-w-[18rem] text-sm text-muted-foreground">{description}</p>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
