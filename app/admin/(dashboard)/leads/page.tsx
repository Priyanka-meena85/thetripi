import Link from "next/link";
import { Plus } from "lucide-react";
import { getAllLeads, type LeadStatus } from "@/lib/db/leads";
import { LEAD_STATUSES, LEAD_STATUS_META } from "@/lib/leads";
import { LeadStatusSelect } from "@/components/admin/lead-status-select";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminLeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const activeStatus = LEAD_STATUSES.includes(status as LeadStatus) ? (status as LeadStatus) : undefined;

  const leads = await getAllLeads(activeStatus ? { status: activeStatus } : undefined);

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy">Leads</h1>
          <p className="mt-1 text-sm text-muted-foreground">{leads.length} lead{leads.length === 1 ? "" : "s"}</p>
        </div>
        <Link
          href="/admin/leads/new"
          className="flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
        >
          <Plus className="size-4" />
          Add lead
        </Link>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <Link
          href="/admin/leads"
          className={cn(
            "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
            !activeStatus ? "bg-navy text-white" : "bg-muted text-foreground/70 hover:bg-muted/70"
          )}
        >
          All
        </Link>
        {LEAD_STATUSES.map((s) => (
          <Link
            key={s}
            href={`/admin/leads?status=${s}`}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
              activeStatus === s ? "bg-navy text-white" : "bg-muted text-foreground/70 hover:bg-muted/70"
            )}
          >
            {LEAD_STATUS_META[s].label}
          </Link>
        ))}
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Contact</th>
              <th className="px-4 py-3 font-medium">Source</th>
              <th className="px-4 py-3 font-medium">Assigned</th>
              <th className="px-4 py-3 font-medium">Created</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {leads.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                  No leads here yet.
                </td>
              </tr>
            )}
            {leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-muted/30">
                <td className="px-4 py-3 font-medium text-foreground">
                  <Link href={`/admin/leads/${lead.id}`} className="hover:text-brand-blue-dark hover:underline">
                    {lead.name}
                  </Link>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{lead.phone}</td>
                <td className="px-4 py-3 text-muted-foreground">{lead.packageSlug ?? lead.source}</td>
                <td className="px-4 py-3 text-muted-foreground">{lead.assignedTo?.name ?? "—"}</td>
                <td className="px-4 py-3 text-muted-foreground">{formatDate(lead.createdAt.toISOString())}</td>
                <td className="px-4 py-3">
                  <LeadStatusSelect leadId={lead.id} status={lead.status as LeadStatus} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
