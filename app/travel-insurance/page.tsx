import type { Metadata } from "next";
import { Shield, HeartPulse, Luggage } from "lucide-react";
import { PageBanner } from "@/components/shared/page-banner";
import { EnquiryForm } from "@/components/shared/enquiry-form";

export const metadata: Metadata = {
  title: "Travel Insurance | TheTripi",
  description: "Optional travel insurance covering medical emergencies, trip cancellation and baggage loss.",
};

const POINTS = [
  { icon: HeartPulse, title: "Medical emergencies", desc: "Coverage for accidents and illness while travelling, including emergency evacuation." },
  { icon: Shield, title: "Trip cancellation", desc: "Reimbursement for non-refundable costs if you need to cancel for a covered reason." },
  { icon: Luggage, title: "Baggage loss or delay", desc: "Compensation for delayed, lost or damaged checked baggage." },
];

export default function TravelInsurancePage() {
  return (
    <div>
      <PageBanner
        eyebrow="Travel services"
        title="Travel Insurance"
        description="Optional for domestic trips, required for most of our international packages."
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
          <h3 className="font-heading text-base font-semibold text-navy">Ask about coverage</h3>
          <div className="mt-4">
            <EnquiryForm context="travel-insurance" />
          </div>
        </div>
      </div>
    </div>
  );
}
