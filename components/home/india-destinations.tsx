import { DestinationCarousel } from "@/components/shared/destination-carousel";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { getDestinationsByRegion } from "@/lib/data/destinations";

export function IndiaDestinations() {
  const items = getDestinationsByRegion("india");
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <ScrollReveal>
        <DestinationCarousel
          eyebrow="Explore the country"
          title="India Destinations"
          description="From snow-clad mountains to tropical backwaters — discover India's most loved states."
          items={items}
          viewAllHref="/packages?region=india"
        />
      </ScrollReveal>
    </section>
  );
}
