import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { getVendorsPage } from "@/lib/db/vendors";
import { ExportCsvButton } from "@/components/admin/export-csv-button";
import { AdminPagination } from "@/components/admin/pagination";
import { parsePage } from "@/lib/pagination";
import { formatDate, cn } from "@/lib/utils";


export const metadata: Metadata = { title: "Vendors" };
export const dynamic = "force-dynamic";

export default async function VendorsPage({
  searchParams,
}: {
  searchParams: Promise<{ archived?: string; q?: string; page?: string }>;
}) {
  const { archived, q, page: pageParam } = await searchParams;
  const showArchived = archived === "1";
  const page = parsePage(pageParam);
  const { items: vendors, total, pageCount } = await getVendorsPage({ archived: showArchived, search: q }, page);

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy">Vendors</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {total} vendor{total === 1 ? "" : "s"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ExportCsvButton
            filename="vendors.csv"
            rows={vendors.map((vendor) => ({
              Name: vendor.name,
              Category: vendor.category,
              Phone: vendor.phone ?? "",
              Email: vendor.email ?? "",
              Payments: vendor._count.payments,
              Added: vendor.createdAt.toISOString(),
            }))}
          />
          <Link
            href="/admin/vendors/new"
            className="flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
          >
            <Plus className="size-4" />
            Add vendor
          </Link>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <Link
            href="/admin/vendors"
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
              !showArchived ? "bg-navy text-white" : "bg-muted text-foreground/70 hover:bg-muted/70"
            )}
          >
            Active
          </Link>
          <Link
            href="/admin/vendors?archived=1"
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
              showArchived ? "bg-navy text-white" : "bg-muted text-foreground/70 hover:bg-muted/70"
            )}
          >
            Archived
          </Link>
        </div>
        <form className="flex items-center gap-2">
          {showArchived && <input type="hidden" name="archived" value="1" />}
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="Search name, category or phone…"
            className="h-9 w-64 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
          />
        </form>
      </div>

      <div className="mt-5 overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Contact</th>
              <th className="px-4 py-3 font-medium">Payments</th>
              <th className="px-4 py-3 font-medium">Added</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {vendors.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">
                  No vendors here yet.
                </td>
              </tr>
            )}
            {vendors.map((vendor) => (
              <tr key={vendor.id} className="hover:bg-muted/30">
                <td className="px-4 py-3 font-medium text-foreground">
                  <Link href={`/admin/vendors/${vendor.id}`} className="hover:text-brand-blue-dark hover:underline">
                    {vendor.name}
                  </Link>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{vendor.category}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  {vendor.phone ?? "—"}
                  {vendor.email ? ` · ${vendor.email}` : ""}
                </td>
                <td className="px-4 py-3 text-muted-foreground">{vendor._count.payments}</td>
                <td className="px-4 py-3 text-muted-foreground">{formatDate(vendor.createdAt.toISOString())}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <AdminPagination
          basePath="/admin/vendors"
          page={page}
          pageCount={pageCount}
          searchParams={{ archived: showArchived ? "1" : undefined, q }}
        />
      </div>
    </div>
  );
}
