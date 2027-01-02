import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { getQuotationsPage } from "@/lib/db/quotations";
import { QUOTATION_STATUSES, QUOTATION_STATUS_META, type QuotationStatus } from "@/lib/sales";
import { AdminPagination } from "@/components/admin/pagination";
import { parsePage } from "@/lib/pagination";
import { formatDate, formatPrice, cn } from "@/lib/utils";


export const metadata: Metadata = { title: "Quotations" };
export const dynamic = "force-dynamic";

export default async function QuotationsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; page?: string }>;
}) {
  const { status, page: pageParam } = await searchParams;
  const activeStatus = QUOTATION_STATUSES.includes(status as QuotationStatus) ? (status as QuotationStatus) : undefined;
  const page = parsePage(pageParam);
  const { items: quotations, total, pageCount } = await getQuotationsPage(
    activeStatus ? { status: activeStatus } : undefined,
    page
  );

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy">Quotations</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {total} quotation{total === 1 ? "" : "s"}
          </p>
        </div>
        <Link
          href="/admin/quotations/new"
          className="flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
        >
          <Plus className="size-4" />
          New quotation
        </Link>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <Link
          href="/admin/quotations"
          className={cn(
            "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
            !activeStatus ? "bg-navy text-white" : "bg-muted text-foreground/70 hover:bg-muted/70"
          )}
        >
          All
        </Link>
        {QUOTATION_STATUSES.map((s) => (
          <Link
            key={s}
            href={`/admin/quotations?status=${s}`}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
              activeStatus === s ? "bg-navy text-white" : "bg-muted text-foreground/70 hover:bg-muted/70"
            )}
          >
            {QUOTATION_STATUS_META[s].label}
          </Link>
        ))}
      </div>

      <div className="mt-5 overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Number</th>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Total</th>
              <th className="px-4 py-3 font-medium">Created</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {quotations.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                  No quotations here yet.
                </td>
              </tr>
            )}
            {quotations.map((q) => (
              <tr key={q.id} className="hover:bg-muted/30">
                <td className="px-4 py-3 font-medium text-foreground">
                  <Link href={`/admin/quotations/${q.id}`} className="hover:text-brand-blue-dark hover:underline">
                    {q.quotationNumber}
                  </Link>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{q.customer?.name ?? q.lead?.name ?? "—"}</td>
                <td className="px-4 py-3 text-muted-foreground">{q.title}</td>
                <td className="px-4 py-3 text-muted-foreground">{formatPrice(q.total)}</td>
                <td className="px-4 py-3 text-muted-foreground">{formatDate(q.createdAt.toISOString())}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${QUOTATION_STATUS_META[q.status as QuotationStatus].badgeClass}`}>
                    {QUOTATION_STATUS_META[q.status as QuotationStatus].label}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <AdminPagination basePath="/admin/quotations" page={page} pageCount={pageCount} searchParams={{ status: activeStatus }} />
      </div>
    </div>
  );
}
