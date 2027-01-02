import Link from "next/link";
import { ArrowRight, HelpCircle } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { getAllFaqs } from "@/lib/db/faqs";
import { pickHomeFaqs } from "@/lib/faq-picks";

export async function FaqSection() {
  const all = await getAllFaqs();
  const faqs = pickHomeFaqs(all);
  if (faqs.length === 0) return null;

  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading eyebrow="Good to know" title="Frequently Asked Questions" align="center" className="mb-8" />
          <div className="grid items-start gap-4 lg:grid-cols-2">
            {faqs.map((faq) => (
              <Accordion key={faq.id} className="rounded-2xl bg-white px-5 shadow-sm ring-1 ring-foreground/10">
                <AccordionItem value={faq.id} className="border-0!">
                  <AccordionTrigger className="gap-3 py-4 hover:no-underline">
                    <span className="flex items-start gap-3">
                      <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue-dark">
                        <HelpCircle className="size-4" />
                      </span>
                      <span>
                        {faq.category && (
                          <span className="mb-0.5 block text-[11px] font-semibold tracking-wide text-brand-blue-dark uppercase">
                            {faq.category}
                          </span>
                        )}
                        <span className="text-[15px] font-semibold text-navy">{faq.question}</span>
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pl-10 text-sm leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent>
                </AccordionItem>
              </Accordion>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
            >
              See all {all.length} questions <ArrowRight className="size-4" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
