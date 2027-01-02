import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { getCampaignsPage } from "@/lib/db/campaigns";
import { deleteCampaign } from "@/lib/actions/campaigns";
import { DeleteButton } from "@/components/admin/delete-button";
import { AdminPagination } from "@/components/admin/pagination";
import { parsePage } from "@/lib/pagination";
import { formatDate } from "@/lib/utils";


export const metadata: Metadata = { title: "Campaigns" };
export const dynamic = "force-dynamic";

export default async function CampaignsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageParam } = await searchParams;
  const page = parsePage(pageParam);
  const { items: campaigns, total, pageCount } = await getCampaignsPage(page);

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy">Campaigns</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {total} campaign{total === 1 ? "" : "s"}
          </p>
        </div>
        <Link
          href="/admin/campaigns/new"
          className="flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
        >
          <Plus className="size-4" />
          New campaign
        </Link>
      </div>

      <div className="mt-5 overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Channel</th>
              <th className="px-4 py-3 font-medium">Dates</th>
              <th className="px-4 py-3 font-medium">Leads</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {campaigns.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">
                  No campaigns yet.
                </td>
              </tr>
            )}
            {campaigns.map((campaign) => (
              <tr key={campaign.id} className="hover:bg-muted/30">
                <td className="px-4 py-3 font-medium text-foreground">
                  <Link href={`/admin/campaigns/${campaign.id}`} className="hover:text-brand-blue-dark hover:underline">
                    {campaign.name}
                  </Link>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{campaign.channel}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  {campaign.startDate ? formatDate(campaign.startDate.toISOString()) : "—"}
                  {campaign.endDate ? ` → ${formatDate(campaign.endDate.toISOString())}` : ""}
                </td>
                <td className="px-4 py-3 text-muted-foreground">{campaign._count.leads}</td>
                <td className="px-4 py-3 text-right">
                  <DeleteButton action={deleteCampaign.bind(null, campaign.id)} label="campaign" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <AdminPagination basePath="/admin/campaigns" page={page} pageCount={pageCount} />
      </div>
    </div>
  );
}
