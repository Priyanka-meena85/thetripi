import type { Metadata } from "next";
import { PageBanner } from "@/components/shared/page-banner";
import { FaqBrowser } from "@/components/shared/faq-browser";
import { faqs } from "@/lib/data/faqs";

export const metadata: Metadata = {
  title: "FAQ | TheTripi",
  description: "Answers to common questions about booking, payment, visas and on-trip support.",
};

export default function FaqPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Good to know"
        title="Frequently Asked Questions"
        description="Filter by topic, or just ask us directly — a real person replies within the hour."
      />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <FaqBrowser faqs={faqs} />
      </div>
    </div>
  );
}
