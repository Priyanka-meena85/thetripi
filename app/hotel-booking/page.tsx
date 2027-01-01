import type { Metadata } from "next";
import { Hotel, BadgeCheck, Wallet } from "lucide-react";
import { PageBanner } from "@/components/shared/page-banner";
import { EnquiryForm } from "@/components/shared/enquiry-form";
import { FeatureCard } from "@/components/shared/feature-card";
import { QuotePanel } from "@/components/shared/quote-panel";

export const metadata: Metadata = {
  title: "Hotel Booking | TheTripi",
  description: "Verified hotel and homestay bookings, standalone or as part of a TheTripi package.",
};

const POINTS = [
  { icon: Hotel, title: "Verified stays only", desc: "Every hotel and homestay is personally inspected before it's listed." },
  { icon: BadgeCheck, title: "Best rate match", desc: "Tell us a listing you've found elsewhere and we'll try to match or beat it." },
  { icon: Wallet, title: "Pay in parts", desc: "A small deposit holds your room, balance due before check-in." },
];

export default function HotelBookingPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Travel services"
        title="Hotel Booking"
        description="Book a verified stay on its own, or let us bundle it into a full itinerary."
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
        <div className="grid gap-5 sm:grid-cols-3">
          {POINTS.map(({ icon: Icon, title, desc }, i) => (
            <FeatureCard key={title} icon={<Icon className="size-5" />} title={title} description={desc} index={i} />
          ))}
        </div>
        <QuotePanel icon={Hotel} title="Check availability" subtitle="Reply within the hour">
          <EnquiryForm context="hotel-booking" />
        </QuotePanel>
      </div>
    </div>
  );
}
