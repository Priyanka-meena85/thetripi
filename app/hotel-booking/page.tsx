import type { Metadata } from "next";
import { Hotel, BadgeCheck, Wallet } from "lucide-react";
import { PageBanner } from "@/components/shared/page-banner";
import { EnquiryForm } from "@/components/shared/enquiry-form";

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
          {POINTS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl bg-white p-5 ring-1 ring-foreground/10">
              <Icon className="size-5 text-brand-blue-dark" />
              <p className="mt-3 font-heading text-sm font-semibold text-navy">{title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
        <div className="h-fit rounded-2xl bg-white p-6 ring-1 ring-foreground/10">
          <h3 className="font-heading text-base font-semibold text-navy">Check availability</h3>
          <div className="mt-4">
            <EnquiryForm context="hotel-booking" />
          </div>
        </div>
      </div>
    </div>
  );
}
