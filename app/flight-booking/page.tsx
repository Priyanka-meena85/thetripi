import type { Metadata } from "next";
import { Plane, Percent, Headset } from "lucide-react";
import { PageBanner } from "@/components/shared/page-banner";
import { EnquiryForm } from "@/components/shared/enquiry-form";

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
          {POINTS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl bg-white p-5 ring-1 ring-foreground/10">
              <Icon className="size-5 text-brand-blue-dark" />
              <p className="mt-3 font-heading text-sm font-semibold text-navy">{title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
        <div className="h-fit rounded-2xl bg-white p-6 ring-1 ring-foreground/10">
          <h3 className="font-heading text-base font-semibold text-navy">Get a flight quote</h3>
          <div className="mt-4">
            <EnquiryForm context="flight-booking" />
          </div>
        </div>
      </div>
    </div>
  );
}
