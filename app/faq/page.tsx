import type { Metadata } from "next";
import { PageBanner } from "@/components/shared/page-banner";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { groupFaqs } from "@/lib/faq-picks";
import { SITE } from "@/lib/constants";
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
  const groups = groupFaqs(faqs);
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
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[220px_1fr] lg:gap-14 lg:px-8">
        <nav aria-label="FAQ topics" className="lg:sticky lg:top-24 lg:self-start">
          <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">Topics</p>
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {groups.map((g) => (
              <li key={g.id}>
                <a
                  href={`#${g.id}`}
                  className="flex items-center justify-between gap-3 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-navy ring-1 ring-foreground/10 hover:bg-muted lg:rounded-lg lg:bg-transparent lg:px-3 lg:ring-0"
                >
                  {g.category}
                  <span className="text-xs text-muted-foreground">{g.items.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-12">
          {groups.map((g) => (
            <section key={g.id} id={g.id} className="scroll-mt-24">
              <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">{g.category}</h2>
              <div className="mt-4 divide-y divide-border rounded-2xl bg-white shadow-sm ring-1 ring-foreground/10">
                {g.items.map((f) => (
                  <article key={f.id} className="px-5 py-5 sm:px-6">
                    <h3 className="font-heading text-base font-semibold text-navy">{f.question}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/75 sm:text-[15px]">{f.answer}</p>
                  </article>
                ))}
              </div>
            </section>
          ))}

          <div className="rounded-2xl bg-gradient-to-br from-navy to-brand-blue-dark p-6 text-white sm:p-8">
            <p className="font-heading text-lg font-bold">Didn&rsquo;t find your answer?</p>
            <p className="mt-1 text-sm text-white/75">
              Full terms are on the{" "}
              <Link href="/policies/cancellation-refund" className="underline underline-offset-2">
                Cancellation &amp; Refund Policy
              </Link>{" "}
              page, or send us your question.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/contact" className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:bg-white/90">
                Ask us a question
              </Link>
              {SITE.whatsapp && (
                <a
                  href={`https://wa.me/${SITE.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <MessageCircle className="size-4" /> WhatsApp us
                </a>
              )}
              {SITE.phone && (
                <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold ring-1 ring-white/30">
                  <Phone className="size-4" /> {SITE.phoneDisplay ?? SITE.phone}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
