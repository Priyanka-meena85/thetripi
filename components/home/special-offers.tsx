"use client";

import { motion } from "framer-motion";
import { Calendar, Clock3, Heart, Users2, Percent, Ticket } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { TiltCard } from "@/components/shared/tilt-card";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";

const ACCENTS = [
  "bg-brand-orange/15 text-brand-orange-dark",
  "bg-brand-blue/15 text-brand-blue-dark",
  "bg-navy/10 text-navy",
] as const;

const OFFERS = [
  {
    icon: Calendar,
    title: "Seasonal offers",
    description: "Limited-time pricing tied to peak season windows — best snow, best weather, best rates.",
    tag: "Live now",
  },
  {
    icon: Clock3,
    title: "Early booking discount",
    description: "Lock your seat 45 days ahead and save on group departures across the calendar.",
    tag: "Save up to 15%",
  },
  {
    icon: Heart,
    title: "Honeymoon deals",
    description: "Complimentary room upgrades and private experiences on select honeymoon packages.",
    tag: "Couples only",
  },
  {
    icon: Users2,
    title: "Family package offers",
    description: "Child discounts and family-friendly room configurations on every family itinerary.",
    tag: "Kids go further",
  },
  {
    icon: Percent,
    title: "Group discounts",
    description: "The bigger the group, the lower the per-person price — ask us for a custom group quote.",
    tag: "6+ travellers",
  },
  {
    icon: Ticket,
    title: "Promotional coupons",
    description: "Seasonal coupon codes shared on WhatsApp and Instagram — follow us so you don't miss one.",
    tag: "Code-based",
  },
] as const;

export function SpecialOffers() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-white py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Save more"
            title="Special Offers"
            description="Current ways to get a better price on your next trip."
            className="mb-8"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {OFFERS.map(({ icon: Icon, title, description, tag }, i) => {
              const accent = ACCENTS[i % ACCENTS.length];
              return (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={
                    prefersReducedMotion ? { duration: 0 } : { duration: 0.45, delay: (i % 6) * 0.07, ease: "easeOut" }
                  }
                >
                  <TiltCard className="group flex h-full flex-col gap-3 rounded-2xl bg-background p-5 shadow-sm ring-1 ring-foreground/10 transition-shadow hover:shadow-xl">
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex size-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 ${accent}`}
                      >
                        <Icon className="size-5" />
                      </span>
                      <span className="rounded-full bg-brand-blue/15 px-2 py-0.5 text-[11px] font-medium text-brand-blue-dark">
                        {tag}
                      </span>
                    </div>
                    <h3 className="font-heading text-base font-semibold text-navy">{title}</h3>
                    <p className="text-sm text-muted-foreground">{description}</p>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
