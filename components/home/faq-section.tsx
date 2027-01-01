import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { FaqBrowser } from "@/components/shared/faq-browser";
import { getAllFaqs } from "@/lib/db/faqs";

export async function FaqSection() {
  const faqs = await getAllFaqs();

  return (
    <section className="bg-white py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading eyebrow="Good to know" title="Frequently Asked Questions" align="center" className="mb-8" />
          <FaqBrowser faqs={faqs} viewAllHref="/faq" />
        </ScrollReveal>
      </div>
    </section>
  );
}
