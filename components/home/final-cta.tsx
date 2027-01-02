"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone, Sparkles } from "lucide-react";
import { EnquiryForm } from "@/components/shared/enquiry-form";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";
import { SITE } from "@/lib/constants";

export function FinalCta() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <ScrollReveal>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-navy to-brand-blue-dark p-6 sm:p-10 lg:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-20 -right-20 size-72 rounded-full bg-brand-blue/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-16 size-80 rounded-full bg-brand-orange/20 blur-3xl"
          />

          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-brand-blue ring-1 ring-white/10">
                <Sparkles className="size-3.5" />
                We&rsquo;ll call you back
              </span>
              <h2 className="font-heading mt-3 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
                Not sure where to go?
              </h2>
              <p className="mt-2 max-w-md text-sm text-white/70 sm:text-base">
                Tell us your rough dates and budget — a trip expert will call you back with 2-3
                tailored options, no pressure, no spam.
              </p>
              {SITE.whatsapp && (
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                className="mt-5 inline-block"
              >
                <a
                  href={`https://wa.me/${SITE.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-black/20"
                >
                  <MessageCircle className="size-4" />
                  WhatsApp us directly
                </a>
              </motion.div>
              )}
              {SITE.phone && (
              <a
                href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                className="mt-3 flex items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
              >
                <Phone className="size-3.5" />
                Or call {SITE.phoneDisplay ?? SITE.phone}
              </a>
              )}
            </div>

            <div className="w-full rounded-2xl bg-white p-5 shadow-xl sm:p-6 lg:w-[360px]">
              <EnquiryForm context="final-cta" compact />
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
