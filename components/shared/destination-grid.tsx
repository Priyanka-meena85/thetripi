"use client";

import { motion } from "framer-motion";
import { DestinationCard } from "@/components/shared/destination-card";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";
import type { Destination } from "@/lib/data/destinations";

export function DestinationGrid({
  destinations,
  packageCounts,
}: {
  destinations: Destination[];
  packageCounts?: Record<string, number>;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {destinations.map((d, i) => (
        <motion.div
          key={d.slug}
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={
            prefersReducedMotion ? { duration: 0 } : { duration: 0.45, delay: (i % 8) * 0.06, ease: "easeOut" }
          }
        >
          <DestinationCard destination={d} packageCount={packageCounts?.[d.slug]} />
        </motion.div>
      ))}
    </div>
  );
}
