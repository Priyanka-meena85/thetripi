import { HeroSection } from "@/components/home/hero-section";
import { TripCategories } from "@/components/home/trip-categories";
import { UpcomingTripsSection } from "@/components/home/upcoming-trips-section";
import { BestSellers } from "@/components/home/best-sellers";
import { IndiaDestinations } from "@/components/home/india-destinations";
import { InternationalDestinations } from "@/components/home/international-destinations";
import { BudgetWeekendTrips } from "@/components/home/budget-weekend-trips";
import { SpecialOffers } from "@/components/home/special-offers";
import { CustomizeTripBanner } from "@/components/home/customize-trip-banner";
import { BookWithConfidence } from "@/components/home/book-with-confidence";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { HowItWorks } from "@/components/home/how-it-works";
import { VisaAssistanceSection } from "@/components/home/visa-assistance-section";
import { ReviewsSection } from "@/components/home/reviews-section";
import { GalleryMedia } from "@/components/home/gallery-media";
import { FaqSection } from "@/components/home/faq-section";
import { BlogsSection } from "@/components/home/blogs-section";
import { FinalCta } from "@/components/home/final-cta";
import { buildDepartures } from "@/lib/data/trips";
import { getAllPackages } from "@/lib/db/packages";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const packages = await getAllPackages();
  const departures = buildDepartures(packages);

  return (
    <div className="home-bands">
      <HeroSection departures={departures} />
      <TripCategories />
      <UpcomingTripsSection departures={departures} />
      <BestSellers />
      <IndiaDestinations />
      <InternationalDestinations />
      <BudgetWeekendTrips />
      <SpecialOffers />
      <CustomizeTripBanner />
      <BookWithConfidence />
      <WhyChooseUs />
      <HowItWorks />
      <VisaAssistanceSection />
      <ReviewsSection />
      <GalleryMedia />
      <FaqSection />
      <BlogsSection />
      <FinalCta />
    </div>
  );
}
