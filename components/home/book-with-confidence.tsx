"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Wallet, CalendarClock, BadgeX, Headset } from "lucide-react";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";

const POINTS = [
  {
    icon: ShieldCheck,
    badge: "20%",
    title: "Secure your spot for just 20%",
    description: "Lock in your seat today and pay the rest closer to departure — no last-minute scramble.",
  },
  {
    icon: Wallet,
    badge: "0%",
    title: "Zero-cost EMI on every trip",
    description: "Split your payment across easy, no-interest instalments at checkout.",
  },
  {
    icon: BadgeX,
    badge: null,
    title: "Free cancellation on group trips",
    description: "Plans change — cancel within the window and get a full refund, no questions asked.",
  },
  {
    icon: CalendarClock,
    badge: null,
    title: "Reschedule at no extra charge",
    description: "Move your dates once, free of charge, up to 15 days before departure.",
  },
  {
    icon: Headset,
    badge: "24/7",
    title: "24×7 support & trained trip captains",
    description: "A real person is always one call away — before, during and after your trip.",
  },
] as const;

export function BookWithConfidence() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy via-navy to-brand-blue-dark py-14 sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 -left-20 size-72 rounded-full bg-brand-blue/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -bottom-24 size-80 rounded-full bg-brand-orange/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-10 flex flex-col items-center text-center">
            <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-brand-blue uppercase">
              Zero surprises
            </p>
            <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              Book with Confidence
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {POINTS.map(({ icon: Icon, badge, title, description }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.5, delay: i * 0.08, ease: "easeOut" }
                }
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                className="group relative flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-colors hover:border-brand-orange/40 hover:bg-white/10"
              >
                <span className="relative flex size-12 items-center justify-center rounded-xl bg-white/10 text-brand-blue transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <Icon className="size-6" />
                  {badge && (
                    <span className="absolute -top-2 -right-2 rounded-full bg-brand-orange-ink px-1.5 py-0.5 text-xs font-bold text-white shadow">
                      {badge}
                    </span>
                  )}
                </span>
                <h3 className="font-heading text-sm font-semibold text-white">{title}</h3>
                <p className="text-xs leading-relaxed text-white/60">{description}</p>
              </motion.div>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-white/40">T&amp;C applied*</p>
        </ScrollReveal>
      </div>
    </section>
  );
}
