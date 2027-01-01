import type { Metadata } from "next";
import { SectionHeading } from "@/components/shared/section-heading";
import { DestinationCard } from "@/components/shared/destination-card";
import { getDestinationsByRegion } from "@/lib/data/destinations";

export const metadata: Metadata = {
  title: "Destinations | TheTripi",
  description: "Browse every destination TheTripi runs trips to, across India and abroad.",
};

export default function DestinationsPage() {
  const india = getDestinationsByRegion("india");
  const international = getDestinationsByRegion("international");

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Browse by place" title="Destinations" className="mb-10" />

      <section id="india" className="scroll-mt-24">
        <h2 className="mb-5 font-heading text-xl font-bold text-navy">India</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {india.map((d) => (
            <DestinationCard key={d.slug} destination={d} />
          ))}
        </div>
      </section>

      <section id="international" className="mt-14 scroll-mt-24">
        <h2 className="mb-5 font-heading text-xl font-bold text-navy">International</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {international.map((d) => (
            <DestinationCard key={d.slug} destination={d} />
          ))}
        </div>
      </section>
    </div>
  );
}
