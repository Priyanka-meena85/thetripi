import type { Metadata } from "next";
import { Users, Presentation, Trophy } from "lucide-react";
import { PageBanner } from "@/components/shared/page-banner";
import { EnquiryForm } from "@/components/shared/enquiry-form";

export const metadata: Metadata = {
  title: "Corporate Tours & Offsites | TheTripi",
  description: "Team offsites, incentive trips and corporate retreats planned end to end.",
};

const SERVICES = [
  { icon: Users, title: "Team offsites", desc: "2-4 day retreats with team-building activities built into the itinerary." },
  { icon: Trophy, title: "Incentive trips", desc: "Reward top performers with a fully managed group trip, domestic or international." },
  { icon: Presentation, title: "Conferences & events", desc: "Venue booking, stay and logistics for company events of any size." },
];

export default function CorporateToursPage() {
  return (
    <div>
      <PageBanner
        eyebrow="For teams"
        title="Corporate Tours"
        description="From a 20-person team offsite to a 200-person incentive trip, we handle the logistics so you don't have to."
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
        <div>
          <div className="grid gap-5 sm:grid-cols-3">
            {SERVICES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl bg-white p-5 ring-1 ring-foreground/10">
                <Icon className="size-5 text-brand-blue-dark" />
                <p className="mt-3 font-heading text-sm font-semibold text-navy">{title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
          <h2 className="mt-10 font-heading text-lg font-bold text-navy">Past events</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            We&rsquo;ve run offsites for teams of 15 to 150 across Goa, Himachal and Southeast Asia. Case
            studies and references are shared on request once we understand your brief.
          </p>
        </div>
        <div className="h-fit rounded-2xl bg-white p-6 ring-1 ring-foreground/10">
          <h3 className="font-heading text-base font-semibold text-navy">Request a proposal</h3>
          <div className="mt-4">
            <EnquiryForm context="corporate-tours" />
          </div>
        </div>
      </div>
    </div>
  );
}
