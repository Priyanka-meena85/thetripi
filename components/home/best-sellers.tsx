import { TripCarousel } from "@/components/shared/trip-carousel";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { getBestSellers } from "@/lib/db/packages";

export async function BestSellers() {
  const items = await getBestSellers();
  if (items.length === 0) return null;
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <ScrollReveal>
        <TripCarousel
          eyebrow="Traveller favourites"
          title="Best-Selling Packages"
          description="The trips our travellers rebook and recommend the most."
          items={items}
          viewAllHref="/packages"
        />
      </ScrollReveal>
    </section>
  );
}
