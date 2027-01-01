"use client";

import { motion } from "framer-motion";
import { Compass, UserCheck, ShieldCheck, ReceiptText, Headset, SlidersHorizontal } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { TiltCard } from "@/components/shared/tilt-card";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";

const ACCENTS = [
  { badge: "bg-brand-blue/15 text-brand-blue-dark", glow: "group-hover:shadow-brand-blue/10" },
  { badge: "bg-brand-orange/15 text-brand-orange", glow: "group-hover:shadow-brand-orange/10" },
  { badge: "bg-navy/10 text-navy", glow: "group-hover:shadow-navy/10" },
] as const;

const POINTS = [
  { icon: Compass, title: "Personalised travel planning", description: "Every itinerary is tailored to your pace, budget and interests — never an off-the-shelf package." },
  { icon: UserCheck, title: "Experienced trip coordinators", description: "A real person travels with every group, handling permits and logistics end to end." },
  { icon: ShieldCheck, title: "Carefully selected travel partners", description: "Every homestay, hotel, houseboat and local operator is inspected before it's listed on our site." },
  { icon: ReceiptText, title: "Transparent quotations", description: "The price you see includes everything listed — no surprise add-ons at checkout." },
  { icon: Headset, title: "Dedicated customer assistance", description: "A dedicated WhatsApp group and support line for the full duration of your trip." },
  { icon: SlidersHorizontal, title: "Flexible travel options", description: "Pay a small deposit to confirm your seat, customise dates, group size and add-ons anytime." },
] as const;

export function WhyChooseUs() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="why-choose-us" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <ScrollReveal>
        <SectionHeading
          eyebrow="Why TheTripi"
          title="Why Choose Us"
          align="center"
          className="mb-10"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {POINTS.map(({ icon: Icon, title, description }, i) => {
            const accent = ACCENTS[i % ACCENTS.length];
            return (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={
                  prefersReducedMotion ? { duration: 0 } : { duration: 0.5, delay: (i % 3) * 0.1, ease: "easeOut" }
                }
              >
                <TiltCard
                  className={`group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-foreground/10 transition-shadow hover:shadow-xl ${accent.glow}`}
                >
                  <span
                    className={`flex size-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 ${accent.badge}`}
                  >
                    <Icon className="size-5" />
                  </span>
                  <h3 className="font-heading mt-4 text-base font-semibold text-navy">{title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{description}</p>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}
