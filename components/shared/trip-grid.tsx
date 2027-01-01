"use client";

import { motion } from "framer-motion";
import { TripCard } from "@/components/shared/trip-card";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";
import type { packages as Packages } from "@/lib/data/packages";

export function TripGrid({ packages }: { packages: (typeof Packages)[number][] }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {packages.map((pkg, i) => (
        <motion.div
          key={pkg.slug}
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={
            prefersReducedMotion ? { duration: 0 } : { duration: 0.4, delay: (i % 6) * 0.07, ease: "easeOut" }
          }
        >
          <TripCard pkg={pkg} />
        </motion.div>
      ))}
    </div>
  );
}
