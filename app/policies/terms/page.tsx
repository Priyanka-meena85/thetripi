import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/shared/page-banner";
import { TERMS } from "@/lib/data/terms";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Booking, payment and on-trip terms for TheTripi group trips.",
  alternates: { canonical: "/policies/terms" },
};

export default function TermsPage() {
  return (
    <div>
      <PageBanner title="Terms & Conditions" />
      <div className="mx-auto max-w-2xl px-4 py-12 text-sm leading-relaxed text-foreground/80 sm:px-6">
        {Object.entries(TERMS).map(([slug, set]) => (
          <section key={slug} className="mb-10">
            <h2 className="font-heading text-lg font-bold text-navy">{set.title}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {set.terms.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>
        ))}
        <p className="rounded-xl bg-muted px-4 py-3 text-xs text-muted-foreground">
          Cancellation charges are on the{" "}
          <Link href="/policies/cancellation-refund" className="underline underline-offset-2">
            Cancellation &amp; Refund Policy
          </Link>{" "}
          page. Terms for our Uttarakhand trips are coming soon.
        </p>
      </div>
    </div>
  );
}
