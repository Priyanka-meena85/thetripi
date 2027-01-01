"use client";

import { motion } from "framer-motion";
import { Star, PlayCircle, BadgeCheck } from "lucide-react";
import { TiltCard } from "@/components/shared/tilt-card";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";
import type { Review } from "@/lib/data/reviews";

export function ReviewGrid({ reviews }: { reviews: Review[] }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {reviews.map((review, i) => (
        <motion.div
          key={review.id}
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={
            prefersReducedMotion ? { duration: 0 } : { duration: 0.45, delay: (i % 6) * 0.08, ease: "easeOut" }
          }
        >
          <TiltCard className="flex h-full flex-col gap-3 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-foreground/10 transition-shadow hover:shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-blue to-navy font-heading text-sm font-bold text-white">
                  {review.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy">{review.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {review.destination} &middot; {review.tripDate}
                  </p>
                </div>
              </div>
              {review.isVideo && <PlayCircle className="size-5 text-brand-orange" />}
            </div>
            <div className="flex items-center justify-between">
              <div className="flex gap-0.5">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <Star key={j} className="size-3.5 fill-brand-orange text-brand-orange" />
                ))}
              </div>
              {review.verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                  <BadgeCheck className="size-3.5" />
                  Verified booking
                </span>
              )}
            </div>
            <p className="text-sm text-foreground/80">&ldquo;{review.text}&rdquo;</p>
          </TiltCard>
        </motion.div>
      ))}
    </div>
  );
}
