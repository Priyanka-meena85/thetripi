"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { FileCheck2, ClipboardCheck, Radar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";

const STEPS = [
  { icon: ClipboardCheck, title: "Document checklist", description: "A country-specific checklist shared the moment you book an international trip." },
  { icon: FileCheck2, title: "Expert review", description: "Our visa team reviews your application before submission to catch errors early." },
  { icon: Radar, title: "Status tracking", description: "Track your application status until your visa is stamped and ready." },
] as const;

export function VisaAssistanceSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <ScrollReveal>
        <div className="relative grid items-center gap-8 overflow-hidden rounded-3xl bg-white p-6 shadow-sm ring-1 ring-foreground/10 sm:p-10 lg:grid-cols-2">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-20 -left-20 size-64 rounded-full bg-brand-blue/10 blur-3xl"
          />
          <div className="relative">
            <SectionHeading eyebrow="For international trips" title="Visa Assistance" />
            <div className="mt-6 flex flex-col gap-5">
              {STEPS.map(({ icon: Icon, title, description }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: prefersReducedMotion ? 0 : -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={
                    prefersReducedMotion ? { duration: 0 } : { duration: 0.45, delay: i * 0.12, ease: "easeOut" }
                  }
                  className="group flex gap-3"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue/15 text-brand-blue-dark transition-transform duration-300 group-hover:scale-110 group-hover:bg-brand-blue/25">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <p className="font-heading text-sm font-semibold text-navy">{title}</p>
                    <p className="text-sm text-muted-foreground">{description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <Link href="/visa-assistance">
              <Button className="mt-6 gap-2 bg-navy text-white hover:bg-navy-light">
                Learn more <ArrowRight className="size-4" />
              </Button>
            </Link>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.5, ease: "easeOut" }}
            className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-lg"
          >
            <Image
              src="https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/12-06-05-innsbruck-by-ralfr-164.jpg/1920px-12-06-05-innsbruck-by-ralfr-164.jpg"
              alt="Airport departure terminal"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent" />
          </motion.div>
        </div>
      </ScrollReveal>
    </section>
  );
}
