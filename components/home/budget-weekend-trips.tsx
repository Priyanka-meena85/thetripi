import { TripCarousel } from "@/components/shared/trip-carousel";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { getBudgetTrips } from "@/lib/data/packages";

export function BudgetWeekendTrips() {
  const items = getBudgetTrips(25000);
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <ScrollReveal>
        <TripCarousel
          eyebrow="Easy on the wallet"
          title="Trips Under ₹25,000"
          description="Long weekends and short getaways that don't need a big budget."
          items={items}
          viewAllHref="/packages?budget=25000"
        />
      </ScrollReveal>
    </section>
  );
}
