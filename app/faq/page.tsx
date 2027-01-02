import type { Metadata } from "next";
import { PageBanner } from "@/components/shared/page-banner";
import { FaqBrowser } from "@/components/shared/faq-browser";
import { getAllFaqs } from "@/lib/db/faqs";
import { jsonLd } from "@/lib/json-ld";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "FAQs: Booking, Cancellation & Group Trips from Delhi",
  description:
    "Answers about TheTripi group trips from Delhi to Himachal and Uttarakhand: payment, 5% GST, cancellation charges, meals, check-in time and what is included.",
  alternates: { canonical: "/faq" },
};

export default async function FaqPage() {
  const faqs = await getAllFaqs();
  // FAQPage structured data, so search engines can read each question and answer.
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  return (
    <div>
      {faqs.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd) }} />
      )}
      <PageBanner
        eyebrow="Good to know"
        title="Frequently Asked Questions"
        description="Payments, cancellations, meals and what to expect on our group trips from Delhi."
      />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <FaqBrowser faqs={faqs} />
      </div>
    </div>
  );
}
