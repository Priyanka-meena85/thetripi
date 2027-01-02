import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { getCustomersPage } from "@/lib/db/customers";
import { ExportCsvButton } from "@/components/admin/export-csv-button";
import { AdminPagination } from "@/components/admin/pagination";
import { parsePage } from "@/lib/pagination";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";


export const metadata: Metadata = { title: "Customers" };
export const dynamic = "force-dynamic";

export default async function CustomersPage({
  searchParams,
}: {
  searchParams: Promise<{ archived?: string; q?: string; page?: string }>;
}) {
  const { archived, q, page: pageParam } = await searchParams;
  const showArchived = archived === "1";
  const page = parsePage(pageParam);
  const { items: customers, total, pageCount } = await getCustomersPage({ archived: showArchived, search: q }, page);

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy">Customers</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {total} customer{total === 1 ? "" : "s"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ExportCsvButton
            filename="customers.csv"
            rows={customers.map((customer) => ({
              Name: customer.name,
              Phone: customer.phone,
              Email: customer.email ?? "",
              Tags: (JSON.parse(customer.tags) as string[]).join("; "),
              Bookings: customer._count.bookings,
              "Assigned to": customer.assignedTo?.name ?? "",
              Joined: customer.createdAt.toISOString(),
            }))}
          />
          <Link
            href="/admin/customers/new"
            className="flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
          >
            <Plus className="size-4" />
            Add customer
          </Link>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <Link
            href="/admin/customers"
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
              !showArchived ? "bg-navy text-white" : "bg-muted text-foreground/70 hover:bg-muted/70"
            )}
          >
            Active
          </Link>
          <Link
            href="/admin/customers?archived=1"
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
            placeholder="Search name, phone or email…"
            className="h-9 w-64 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
          />
        </form>
      </div>

      <div className="mt-5 overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Contact</th>
              <th className="px-4 py-3 font-medium">Tags</th>
              <th className="px-4 py-3 font-medium">Bookings</th>
              <th className="px-4 py-3 font-medium">Assigned</th>
              <th className="px-4 py-3 font-medium">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {customers.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                  No customers here yet.
                </td>
              </tr>
            )}
            {customers.map((customer) => {
              const tags = JSON.parse(customer.tags) as string[];
              return (
                <tr key={customer.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3 font-medium text-foreground">
                    <Link href={`/admin/customers/${customer.id}`} className="hover:text-brand-blue-dark hover:underline">
                      {customer.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {customer.phone}
                    {customer.email ? ` · ${customer.email}` : ""}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {tags.length === 0 && <span className="text-muted-foreground">—</span>}
                      {tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-brand-blue/10 px-2 py-0.5 text-[11px] font-medium text-brand-blue-dark">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{customer._count.bookings}</td>
                  <td className="px-4 py-3 text-muted-foreground">{customer.assignedTo?.name ?? "—"}</td>
                  <td className="px-4 py-3 text-muted-foreground">{formatDate(customer.createdAt.toISOString())}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <AdminPagination
          basePath="/admin/customers"
          page={page}
          pageCount={pageCount}
          searchParams={{ archived: showArchived ? "1" : undefined, q }}
        />
      </div>
    </div>
  );
}
