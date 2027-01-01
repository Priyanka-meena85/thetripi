import type { Metadata } from "next";
import { PageBanner } from "@/components/shared/page-banner";

export const metadata: Metadata = { title: "Disclaimer | TheTripi" };

export default function DisclaimerPage() {
  return (
    <div>
      <PageBanner title="Disclaimer" />
      <div className="mx-auto max-w-2xl px-4 py-12 text-sm leading-relaxed text-foreground/80 sm:px-6">
        <p className="text-xs text-muted-foreground">Last updated: 1 January 2027</p>
        <p className="mt-4">
          Prices, itineraries and availability shown on this website are indicative and subject to
          change based on seasonality, local regulations and vendor availability. The final price and
          itinerary will be confirmed at the time of booking.
        </p>
        <p className="mt-4">
          Photos used across the website are for illustrative purposes and may not reflect the exact
          stay, vehicle or view on every departure.
        </p>
        <p className="mt-4">
          Adventure activities (trekking, rafting, paragliding) carry inherent risk. Travellers
          participate at their own discretion and are encouraged to carry adequate travel insurance.
        </p>
      </div>
    </div>
  );
}
