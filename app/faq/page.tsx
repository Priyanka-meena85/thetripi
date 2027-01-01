import type { Metadata } from "next";
import { SectionHeading } from "@/components/shared/section-heading";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { faqs } from "@/lib/data/faqs";

export const metadata: Metadata = {
  title: "FAQ | TheTripi",
  description: "Answers to common questions about booking, payment, visas and on-trip support.",
};

export default function FaqPage() {
  const categories = Array.from(new Set(faqs.map((f) => f.category).filter(Boolean)));

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <SectionHeading eyebrow="Good to know" title="Frequently Asked Questions" className="mb-8" />
      {categories.map((category) => (
        <div key={category} className="mb-8">
          <h2 className="mb-3 font-heading text-sm font-semibold tracking-wide text-brand-blue-dark uppercase">
            {category}
          </h2>
          <Accordion className="divide-y divide-border rounded-2xl bg-white px-5 ring-1 ring-foreground/10">
            {faqs
              .filter((f) => f.category === category)
              .map((faq, i) => (
                <AccordionItem key={faq.question} value={`${category}-${i}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
          </Accordion>
        </div>
      ))}
    </div>
  );
}
