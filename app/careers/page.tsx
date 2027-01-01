import type { Metadata } from "next";
import { Briefcase, Megaphone } from "lucide-react";
import { PageBanner } from "@/components/shared/page-banner";
import { EnquiryForm } from "@/components/shared/enquiry-form";
import { QuotePanel } from "@/components/shared/quote-panel";

export const metadata: Metadata = {
  title: "Careers & Partners | TheTripi",
  description: "Open roles, trip captain applications, and agent/influencer partnerships at TheTripi.",
};

const OPENINGS = [
  { role: "Trip Captain — Himachal & Uttarakhand", type: "Contract, seasonal" },
  { role: "Travel Sales Executive", type: "Full-time, Bengaluru" },
  { role: "Content & Social Media Intern", type: "Internship, remote" },
];

export default function CareersPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Join us"
        title="Careers & Partners"
        description="We're always looking for trip captains, travel sales talent, and agent or influencer partners."
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
        <div>
          <h2 className="font-heading text-lg font-bold text-navy">Open roles</h2>
          <div className="mt-3 flex flex-col gap-3">
            {OPENINGS.map((job) => (
              <div
                key={job.role}
                className="group flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm ring-1 ring-foreground/10 transition-shadow hover:shadow-lg hover:shadow-navy/5"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue-dark transition-transform duration-300 group-hover:scale-110">
                  <Briefcase className="size-4.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-navy">{job.role}</span>
                  <span className="text-xs text-muted-foreground">{job.type}</span>
                </div>
              </div>
            ))}
          </div>
          <h2 className="font-heading mt-10 text-lg font-bold text-navy">Agents & influencers</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            We work with travel agents and content creators on a commission and barter basis. Use the
            form to share your portfolio or agency details and our partnerships team will follow up.
          </p>
        </div>
        <QuotePanel icon={Megaphone} title="Apply or get in touch" subtitle="Reply within 2 business days">
          <EnquiryForm context="careers" />
        </QuotePanel>
      </div>
    </div>
  );
}
