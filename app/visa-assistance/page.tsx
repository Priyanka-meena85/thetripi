import type { Metadata } from "next";
import { ClipboardCheck, FileCheck2, Radar } from "lucide-react";
import { PageBanner } from "@/components/shared/page-banner";
import { EnquiryForm } from "@/components/shared/enquiry-form";

export const metadata: Metadata = {
  title: "Visa Assistance | TheTripi",
  description: "Document checklists, application review and status tracking for every international package.",
};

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
            {[
              { icon: ClipboardCheck, title: "1. Document checklist", desc: "Shared the moment you book, specific to your destination country." },
              { icon: FileCheck2, title: "2. Expert review", desc: "Our visa team checks your application before submission." },
              { icon: Radar, title: "3. Status tracking", desc: "We track your application until the visa is stamped." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl bg-white p-5 ring-1 ring-foreground/10">
                <Icon className="size-5 text-brand-blue-dark" />
                <p className="mt-3 font-heading text-sm font-semibold text-navy">{title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
          <h2 className="mt-10 font-heading text-lg font-bold text-navy">Countries we currently support</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {COUNTRIES.map((c) => (
              <span key={c} className="rounded-full bg-white px-3 py-1.5 text-sm font-medium text-navy ring-1 ring-foreground/10">
                {c}
              </span>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Don&rsquo;t see your destination listed? Tell us in the form and we&rsquo;ll confirm support for it.
          </p>
        </div>
        <div className="h-fit rounded-2xl bg-white p-6 ring-1 ring-foreground/10">
          <h3 className="font-heading text-base font-semibold text-navy">Ask about visa support</h3>
          <div className="mt-4">
            <EnquiryForm context="visa-assistance" />
          </div>
        </div>
      </div>
    </div>
  );
}
