import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/shared/page-banner";
import { TERMS } from "@/lib/data/terms";
import { packages } from "@/lib/data/packages";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy",
  description: "Cancellation charges, credit shell and trip terms for TheTripi group trips.",
  alternates: { canonical: "/policies/cancellation-refund" },
};

export default function CancellationRefundPage() {
  return (
    <div>
      <PageBanner title="Cancellation & Refund Policy" />
      <div className="mx-auto max-w-2xl px-4 py-12 text-sm leading-relaxed text-foreground/80 sm:px-6">
        {Object.entries(TERMS).map(([slug, set]) => {
          const trips = packages.filter((p) => p.termsSlug === slug);
          return (
            <section key={slug} className="mb-10">
              <h2 className="font-heading text-lg font-bold text-navy">{set.title}</h2>
              {trips.length > 0 && (
                <p className="mt-1 text-xs text-muted-foreground">
                  Applies to:{" "}
                  {trips.map((p, i) => (
                    <span key={p.slug}>
                      {i > 0 && ", "}
                      <Link href={`/packages/${p.slug}`} className="underline underline-offset-2 hover:text-navy">
                        {p.title}
                      </Link>
                    </span>
                  ))}
                </p>
              )}
              <h3 className="mt-5 font-semibold text-navy">Cancellation policy</h3>
              <ul className="mt-2 list-disc space-y-2 pl-5">
                {set.cancellation.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <h3 className="mt-6 font-semibold text-navy">Terms &amp; conditions</h3>
              <ul className="mt-2 list-disc space-y-2 pl-5">
                {set.terms.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>
          );
        })}
        <p className="rounded-xl bg-muted px-4 py-3 text-xs text-muted-foreground">
          Policies for our Uttarakhand trips are coming soon.
        </p>
      </div>
    </div>
  );
}
