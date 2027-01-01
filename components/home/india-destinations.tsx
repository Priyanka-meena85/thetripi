import { DestinationCarousel } from "@/components/shared/destination-carousel";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { getDestinationsByRegion } from "@/lib/db/destinations";
import { getPackageCountsByDestination } from "@/lib/db/packages";

export async function IndiaDestinations() {
  const items = await getDestinationsByRegion("india");
  const packageCounts = await getPackageCountsByDestination();
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <ScrollReveal>
        <DestinationCarousel
          eyebrow="Explore the country"
          title="India Destinations"
          description="From snow-clad mountains to tropical backwaters — discover India's most loved states."
          items={items}
          viewAllHref="/packages?region=india"
          packageCounts={packageCounts}
        />
      </ScrollReveal>
    </section>
  );
}
