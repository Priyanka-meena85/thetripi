import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { getLeadsPage, type LeadStatus } from "@/lib/db/leads";
import { LEAD_STATUSES, LEAD_STATUS_META, LEAD_CATEGORIES, LEAD_FILTER_CATEGORIES, LEAD_CATEGORY_META, deriveLeadCategory, type LeadCategory } from "@/lib/leads";
import { LeadStatusSelect } from "@/components/admin/lead-status-select";
import { ExportCsvButton } from "@/components/admin/export-csv-button";
import { AdminPagination } from "@/components/admin/pagination";
import { parsePage } from "@/lib/pagination";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

import { PhoneLinks } from "@/components/admin/phone-links";
import { prisma } from "@/lib/db";

export const metadata: Metadata = { title: "Leads" };
export const dynamic = "force-dynamic";

export default async function AdminLeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; category?: string; q?: string; page?: string }>;
}) {
  const { status, category, q, page: pageParam } = await searchParams;
  const activeStatus = LEAD_STATUSES.includes(status as LeadStatus) ? (status as LeadStatus) : undefined;
  const activeCategory = LEAD_CATEGORIES.includes(category as LeadCategory) ? (category as LeadCategory) : undefined;
  const page = parsePage(pageParam);

  const [{ items: leads, total, pageCount }, trips] = await Promise.all([
    getLeadsPage({ status: activeStatus, category: activeCategory, search: q }, page),
    prisma.package.findMany({ select: { slug: true, title: true } }),
  ]);
  const tripTitle = new Map(trips.map((t) => [t.slug, t.title]));

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy">Leads</h1>
          <p className="mt-1 text-sm text-muted-foreground">{total} lead{total === 1 ? "" : "s"}</p>
        </div>
        <div className="flex items-center gap-2">
          <ExportCsvButton
            filename="leads.csv"
            rows={leads.map((lead) => ({
              Name: lead.name,
              Phone: lead.phone,
              Email: lead.email ?? "",
              Source: lead.source,
              Category: LEAD_CATEGORY_META[deriveLeadCategory(lead.source)].label,
              Status: LEAD_STATUS_META[lead.status as LeadStatus].label,
              "Assigned to": lead.assignedTo?.name ?? "",
              Created: lead.createdAt.toISOString(),
            }))}
          />
          <Link
            href="/admin/leads/new"
            className="flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
          >
            <Plus className="size-4" />
            Add lead
          </Link>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <Link
          href={activeCategory ? `/admin/leads?category=${activeCategory}` : "/admin/leads"}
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
            href={`/admin/leads?status=${s}${activeCategory ? `&category=${activeCategory}` : ""}`}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
              activeStatus === s ? "bg-navy text-white" : "bg-muted text-foreground/70 hover:bg-muted/70"
            )}
          >
            {LEAD_STATUS_META[s].label}
          </Link>
        ))}
      </div>

      <form className="mt-3 flex items-center gap-2">
        {activeStatus && <input type="hidden" name="status" value={activeStatus} />}
        {activeCategory && <input type="hidden" name="category" value={activeCategory} />}
        <input
          type="search"
          name="q"
          defaultValue={q}
          aria-label="Search leads"
          placeholder="Search name, phone or email…"
          className="h-9 w-full max-w-72 rounded-md border border-input bg-white px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
        />
        {q && (
          <Link href="/admin/leads" className="text-xs font-medium text-muted-foreground hover:text-navy">
            Clear
          </Link>
        )}
      </form>

      <div className="mt-2 flex flex-wrap gap-2">
        <Link
          href={activeStatus ? `/admin/leads?status=${activeStatus}` : "/admin/leads"}
          className={cn(
            "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
            !activeCategory ? "border-navy bg-navy/5 text-navy" : "border-border text-foreground/60 hover:bg-muted/50"
          )}
        >
          All categories
        </Link>
        {LEAD_FILTER_CATEGORIES.map((c) => (
          <Link
            key={c}
            href={`/admin/leads?category=${c}${activeStatus ? `&status=${activeStatus}` : ""}`}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
              activeCategory === c ? "border-navy bg-navy/5 text-navy" : "border-border text-foreground/60 hover:bg-muted/50"
            )}
          >
            {LEAD_CATEGORY_META[c].label}
          </Link>
        ))}
      </div>

      <div className="mt-5 overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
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
                  {q ? `No leads match "${q}".` : "No leads here yet."}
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
                <td className="px-4 py-3 whitespace-nowrap"><PhoneLinks phone={lead.phone} compact /></td>
                <td className="px-4 py-3 text-muted-foreground">
                  {lead.packageSlug ? (tripTitle.get(lead.packageSlug) ?? lead.packageSlug) : lead.source}
                  <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-foreground/60">
                    {LEAD_CATEGORY_META[deriveLeadCategory(lead.source)].label}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{lead.assignedTo?.name ?? "—"}</td>
                <td className="px-4 py-3 text-muted-foreground">{formatDate(lead.createdAt.toISOString())}</td>
                <td className="px-4 py-3">
                  <LeadStatusSelect leadId={lead.id} status={lead.status as LeadStatus} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <AdminPagination
          basePath="/admin/leads"
          page={page}
          pageCount={pageCount}
          searchParams={{ status: activeStatus, category: activeCategory, q }}
        />
      </div>
    </div>
  );
}
