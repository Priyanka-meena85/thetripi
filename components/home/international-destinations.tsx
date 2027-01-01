import { DestinationCarousel } from "@/components/shared/destination-carousel";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { getDestinationsByRegion } from "@/lib/db/destinations";
import { getPackageCountsByDestination } from "@/lib/db/packages";

export async function InternationalDestinations() {
  const items = await getDestinationsByRegion("international");
  const packageCounts = await getPackageCountsByDestination();
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <DestinationCarousel
            eyebrow="Explore the world"
            title="International Destinations"
            description="New cultures, breathtaking places and unforgettable experiences."
            items={items}
            viewAllHref="/packages?region=international"
            packageCounts={packageCounts}
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
