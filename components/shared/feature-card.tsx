"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";

export function FeatureCard({
  icon,
  title,
  description,
  index = 0,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  index?: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={
        prefersReducedMotion ? { duration: 0 } : { duration: 0.45, delay: index * 0.08, ease: "easeOut" }
      }
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-foreground/10 transition-shadow hover:shadow-lg hover:shadow-navy/5"
    >
      <span className="flex size-11 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue-dark transition-transform duration-300 group-hover:scale-110 group-hover:bg-brand-blue/15">
        {icon}
      </span>
      <p className="font-heading mt-4 text-sm font-semibold text-navy">{title}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
    </motion.div>
  );
}
