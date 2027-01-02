import type { Metadata } from "next";
import { PageBanner } from "@/components/shared/page-banner";
import { DestinationGrid } from "@/components/shared/destination-grid";
import { getDestinationsByRegion } from "@/lib/db/destinations";
import { getPackageCountsByDestination } from "@/lib/db/packages";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Browse every destination TheTripi runs trips to, in Himachal Pradesh and Uttarakhand.",
};

export default async function DestinationsPage() {
  const india = await getDestinationsByRegion("india");
  const international = await getDestinationsByRegion("international");
  const packageCounts = await getPackageCountsByDestination();

  return (
    <div>
      <PageBanner
        eyebrow="Browse by place"
        title="Destinations"
        description="Pick a place and we'll show you every trip we run there."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <section id="india" className="scroll-mt-24">
          <h2 className="mb-5 font-heading text-xl font-bold text-navy">India</h2>
          <DestinationGrid destinations={india} packageCounts={packageCounts} />
        </section>

        {international.length > 0 && (
          <section id="international" className="mt-14 scroll-mt-24">
            <h2 className="mb-5 font-heading text-xl font-bold text-navy">International</h2>
            <DestinationGrid destinations={international} packageCounts={packageCounts} />
          </section>
        )}
      </div>
    </div>
  );
}
