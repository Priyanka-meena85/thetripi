import type { Metadata } from "next";
import { PageBanner } from "@/components/shared/page-banner";
import { EnquiryForm } from "@/components/shared/enquiry-form";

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
              <div key={job.role} className="flex items-center justify-between rounded-xl bg-white p-4 ring-1 ring-foreground/10">
                <span className="text-sm font-semibold text-navy">{job.role}</span>
                <span className="text-xs text-muted-foreground">{job.type}</span>
              </div>
            ))}
          </div>
          <h2 className="mt-10 font-heading text-lg font-bold text-navy">Agents & influencers</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            We work with travel agents and content creators on a commission and barter basis. Use the
            form to share your portfolio or agency details and our partnerships team will follow up.
          </p>
        </div>
        <div className="h-fit rounded-2xl bg-white p-6 ring-1 ring-foreground/10">
          <h3 className="font-heading text-base font-semibold text-navy">Apply or get in touch</h3>
          <div className="mt-4">
            <EnquiryForm context="careers" />
          </div>
        </div>
      </div>
    </div>
  );
}
