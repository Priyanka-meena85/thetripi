import type { Metadata } from "next";
import { ClipboardCheck, FileCheck2, Radar } from "lucide-react";
import { PageBanner } from "@/components/shared/page-banner";
import { EnquiryForm } from "@/components/shared/enquiry-form";
import { FeatureCard } from "@/components/shared/feature-card";
import { QuotePanel } from "@/components/shared/quote-panel";

export const metadata: Metadata = {
  title: "Visa Assistance | TheTripi",
  description: "Document checklists, application review and status tracking for every international package.",
};

const STEPS = [
  { icon: ClipboardCheck, title: "1. Document checklist", desc: "Shared the moment you book, specific to your destination country." },
  { icon: FileCheck2, title: "2. Expert review", desc: "Our visa team checks your application before submission." },
  { icon: Radar, title: "3. Status tracking", desc: "We track your application until the visa is stamped." },
];

const COUNTRIES = ["Thailand", "Vietnam", "Indonesia (Bali)", "Malaysia", "Singapore", "Nepal"];

export default function VisaAssistancePage() {
  return (
    <div>
      <PageBanner
        eyebrow="For international trips"
        title="Visa Assistance"
        description="We guide every traveller on our international packages from document checklist to visa stamp."
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
        <div>
          <div className="grid gap-5 sm:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, desc }, i) => (
              <FeatureCard key={title} icon={<Icon className="size-5" />} title={title} description={desc} index={i} />
            ))}
          </div>
          <h2 className="font-heading mt-10 text-lg font-bold text-navy">Countries we currently support</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {COUNTRIES.map((c) => (
              <span
                key={c}
                className="rounded-full bg-white px-3 py-1.5 text-sm font-medium text-navy shadow-sm ring-1 ring-foreground/10"
              >
                {c}
              </span>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Don&rsquo;t see your destination listed? Tell us in the form and we&rsquo;ll confirm support for it.
          </p>
        </div>
        <QuotePanel icon={FileCheck2} title="Ask about visa support" subtitle="Reply within the hour">
          <EnquiryForm context="visa-assistance" />
        </QuotePanel>
      </div>
    </div>
  );
}
