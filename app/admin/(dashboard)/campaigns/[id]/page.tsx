import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getCampaignById } from "@/lib/db/campaigns";
import { LEAD_STATUS_META, type LeadStatus } from "@/lib/leads";
import { formatDate } from "@/lib/utils";


export const metadata: Metadata = { title: "Campaign" };
export const dynamic = "force-dynamic";

export default async function CampaignDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const campaign = await getCampaignById(id);

  if (!campaign) notFound();

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">{campaign.name}</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {campaign.channel}
        {campaign.startDate ? ` · from ${formatDate(campaign.startDate.toISOString())}` : ""}
        {campaign.endDate ? ` to ${formatDate(campaign.endDate.toISOString())}` : ""}
      </p>
      {campaign.notes && <p className="mt-3 max-w-xl rounded-lg bg-muted/50 p-3 text-sm text-foreground/80">{campaign.notes}</p>}

      <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Phone</th>
              <th className="px-4 py-3 font-medium">Created</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {campaign.leads.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">
                  No leads tagged to this campaign yet.
                </td>
              </tr>
            )}
            {campaign.leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-muted/30">
                <td className="px-4 py-3 font-medium text-foreground">
                  <Link href={`/admin/leads/${lead.id}`} className="hover:text-brand-blue-dark hover:underline">
                    {lead.name}
                  </Link>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{lead.phone}</td>
                <td className="px-4 py-3 text-muted-foreground">{formatDate(lead.createdAt.toISOString())}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${LEAD_STATUS_META[lead.status as LeadStatus].badgeClass}`}>
                    {LEAD_STATUS_META[lead.status as LeadStatus].label}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Link href="/admin/campaigns" className="mt-4 inline-block text-sm font-medium text-muted-foreground hover:text-navy">
        ← Back to all campaigns
      </Link>
    </div>
  );
}
