import { DestinationCarousel } from "@/components/shared/destination-carousel";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { getDestinationsByRegion } from "@/lib/data/destinations";

export function InternationalDestinations() {
  const items = getDestinationsByRegion("international");
  return (
    <section className="bg-white py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <DestinationCarousel
            eyebrow="Explore the world"
            title="International Destinations"
            description="New cultures, breathtaking places and unforgettable experiences."
            items={items}
            viewAllHref="/packages?region=international"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
