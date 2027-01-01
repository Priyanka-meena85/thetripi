import type { Metadata } from "next";
import { Plane, Percent, Headset } from "lucide-react";
import { PageBanner } from "@/components/shared/page-banner";
import { EnquiryForm } from "@/components/shared/enquiry-form";
import { FeatureCard } from "@/components/shared/feature-card";
import { QuotePanel } from "@/components/shared/quote-panel";

export const metadata: Metadata = {
  title: "Flight Booking | TheTripi",
  description: "Domestic and international flight booking alongside your TheTripi package.",
};

const POINTS = [
  { icon: Plane, title: "Domestic & international", desc: "We book flights on all major airlines, synced with your package dates." },
  { icon: Percent, title: "Group fares", desc: "Better fares for group departures booked together." },
  { icon: Headset, title: "Reschedule support", desc: "We handle date changes and cancellations directly with the airline on your behalf." },
];

export default function FlightBookingPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Travel services"
        title="Flight Booking"
        description="Add flights to any package, or book them standalone — we'll find the best fare for your dates."
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
        <div className="grid gap-5 sm:grid-cols-3">
          {POINTS.map(({ icon: Icon, title, desc }, i) => (
            <FeatureCard key={title} icon={<Icon className="size-5" />} title={title} description={desc} index={i} />
          ))}
        </div>
        <QuotePanel icon={Plane} title="Get a flight quote" subtitle="Reply within the hour">
          <EnquiryForm context="flight-booking" />
        </QuotePanel>
      </div>
    </div>
  );
}
