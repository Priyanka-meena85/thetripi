"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, MessageCircle, Phone } from "lucide-react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";
import { SITE } from "@/lib/constants";

type Faq = { question: string; answer: string; category: string | null };

export function FaqBrowser({
  faqs,
  viewAllHref,
}: {
  faqs: Faq[];
  viewAllHref?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const categories = useMemo(
    () => Array.from(new Set(faqs.map((f) => f.category).filter((c): c is string => !!c))),
    [faqs]
  );
  const [active, setActive] = useState<string | null>(null);

  const visible = active ? faqs.filter((f) => f.category === active) : faqs;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px] lg:items-start lg:gap-8">
      <div>
        {categories.length > 1 && (
          <div className="mb-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActive(null)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                active === null
                  ? "bg-navy text-white"
                  : "bg-white text-muted-foreground ring-1 ring-foreground/10 hover:text-navy"
              }`}
            >
              All questions
            </button>
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setActive(c)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  active === c
                    ? "bg-navy text-white"
                    : "bg-white text-muted-foreground ring-1 ring-foreground/10 hover:text-navy"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={active ?? "all"}
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
          >
            <Accordion className="divide-y divide-border rounded-2xl bg-white px-5 shadow-sm ring-1 ring-foreground/10">
              {visible.map((faq, i) => (
                <AccordionItem key={faq.question} value={`${active ?? "all"}-${i}`} className="border-0!">
                  <AccordionTrigger className="gap-3 py-3.5 hover:no-underline">
                    <span className="flex items-start gap-3">
                      <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue-dark">
                        <HelpCircle className="size-4" />
                      </span>
                      <span>{faq.question}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pl-10">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </AnimatePresence>

        {viewAllHref && (
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Have another question?{" "}
            <Link href={viewAllHref} className="font-semibold text-navy hover:underline">
              See the full FAQ
            </Link>
          </p>
        )}
      </div>

      {(SITE.whatsapp || SITE.phone) && (
      <div className="rounded-2xl bg-gradient-to-br from-navy to-brand-blue-dark p-6 text-white lg:sticky lg:top-24">
        <p className="font-heading text-base font-bold">Still have questions?</p>
        <p className="mt-1.5 text-sm text-white/70">
          Our team will get back to you.
        </p>
        <div className="mt-5 flex flex-col gap-2.5">
          {SITE.whatsapp && (
          <a
            href={`https://wa.me/${SITE.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03] active:scale-95"
          >
            <MessageCircle className="size-4" />
            WhatsApp us
          </a>
          )}
          {SITE.phone && (
          <a
            href={`tel:${SITE.phone.replace(/\s/g, "")}`}
            className="flex items-center justify-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/20 transition-colors hover:bg-white/20"
          >
            <Phone className="size-4" />
            {SITE.phoneDisplay ?? SITE.phone}
          </a>
          )}
        </div>
      </div>
      )}
    </div>
  );
}
