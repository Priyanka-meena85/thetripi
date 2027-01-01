"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";

export function ProcessSteps({
  eyebrow,
  title,
  steps,
}: {
  eyebrow?: string;
  title: string;
  steps: { icon: ReactNode; title: string; description: string }[];
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <ScrollReveal>
      <SectionHeading eyebrow={eyebrow} title={title} align="center" className="mb-10" />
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

        {steps.map(({ icon, title: stepTitle, description }, i) => (
          <motion.div
            key={stepTitle}
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.5, delay: i * 0.15, ease: "easeOut" }}
            className="group relative z-10 flex flex-col items-center text-center"
          >
            <span className="relative flex size-14 items-center justify-center rounded-full bg-navy text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-brand-blue-dark">
              {icon}
            </span>
            <span className="absolute -top-2 left-1/2 flex size-6 -translate-x-[calc(50%-1.6rem)] items-center justify-center rounded-full bg-brand-orange-ink text-xs font-bold text-white shadow-sm">
              {i + 1}
            </span>
            <h3 className="font-heading mt-4 text-base font-semibold text-navy">{stepTitle}</h3>
            <p className="mt-1 max-w-[18rem] text-sm text-muted-foreground">{description}</p>
          </motion.div>
        ))}
      </div>
    </ScrollReveal>
  );
}
