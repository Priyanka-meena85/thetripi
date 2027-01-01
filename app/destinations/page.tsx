import type { Metadata } from "next";
import { PageBanner } from "@/components/shared/page-banner";
import { DestinationGrid } from "@/components/shared/destination-grid";
import { getDestinationsByRegion } from "@/lib/data/destinations";

export const metadata: Metadata = {
  title: "Destinations | TheTripi",
  description: "Browse every destination TheTripi runs trips to, across India and abroad.",
};

export default function DestinationsPage() {
  const india = getDestinationsByRegion("india");
  const international = getDestinationsByRegion("international");

  return (
    <div>
      <PageBanner
        eyebrow="Browse by place"
        title="Destinations"
        description="From Himalayan treks to island honeymoons — pick a place and we'll show you every trip we run there."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <section id="india" className="scroll-mt-24">
          <h2 className="mb-5 font-heading text-xl font-bold text-navy">India</h2>
          <DestinationGrid destinations={india} />
        </section>

        <section id="international" className="mt-14 scroll-mt-24">
          <h2 className="mb-5 font-heading text-xl font-bold text-navy">International</h2>
          <DestinationGrid destinations={international} />
        </section>
      </div>
    </div>
  );
}
