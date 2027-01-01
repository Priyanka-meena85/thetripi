import Link from "next/link";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { faqs } from "@/lib/data/faqs";

export function FaqSection() {
  const topFaqs = faqs.slice(0, 7);
  return (
    <section className="bg-white py-10">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading eyebrow="Good to know" title="Frequently Asked Questions" align="center" className="mb-8" />
          <Accordion className="divide-y divide-border rounded-2xl bg-background px-5 ring-1 ring-foreground/10">
            {topFaqs.map((faq, i) => (
              <AccordionItem key={faq.question} value={`faq-${i}`} className="border-0!">
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Have another question? <Link href="/faq" className="font-semibold text-navy hover:underline">See the full FAQ</Link>
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
