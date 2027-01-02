import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { getBookingsPage } from "@/lib/db/bookings";
import { BOOKING_STATUSES, BOOKING_STATUS_META, BOOKING_TYPE_META, type BookingStatus, type BookingType } from "@/lib/sales";
import { ExportCsvButton } from "@/components/admin/export-csv-button";
import { AdminPagination } from "@/components/admin/pagination";
import { parsePage } from "@/lib/pagination";
import { formatDate, formatPrice, cn } from "@/lib/utils";


export const metadata: Metadata = { title: "Bookings" };
export const dynamic = "force-dynamic";

export default async function BookingsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string; page?: string }>;
}) {
  const { status, q, page: pageParam } = await searchParams;
  const activeStatus = BOOKING_STATUSES.includes(status as BookingStatus) ? (status as BookingStatus) : undefined;
  const page = parsePage(pageParam);
  const { items: bookings, total, pageCount } = await getBookingsPage({ status: activeStatus, search: q }, page);

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy">Bookings</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {total} booking{total === 1 ? "" : "s"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ExportCsvButton
            filename="bookings.csv"
            rows={bookings.map((b) => ({
              "Booking #": b.bookingNumber,
              Customer: b.customer.name,
              Package: b.packageTitle,
              Type: BOOKING_TYPE_META[b.type as BookingType]?.label ?? b.type,
              Departure: b.departureDate ? b.departureDate.toISOString() : "",
              Total: b.totalAmount,
              Paid: b.amountPaid,
              Status: BOOKING_STATUS_META[b.status as BookingStatus].label,
            }))}
          />
          <Link
            href="/admin/bookings/new"
            className="flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
          >
            <Plus className="size-4" />
            New booking
          </Link>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/bookings"
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
              !activeStatus ? "bg-navy text-white" : "bg-muted text-foreground/70 hover:bg-muted/70"
            )}
          >
            All
          </Link>
          {BOOKING_STATUSES.map((s) => (
            <Link
              key={s}
              href={`/admin/bookings?status=${s}`}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
                activeStatus === s ? "bg-navy text-white" : "bg-muted text-foreground/70 hover:bg-muted/70"
              )}
            >
              {BOOKING_STATUS_META[s].label}
            </Link>
          ))}
        </div>
        <form className="flex items-center gap-2">
          {activeStatus && <input type="hidden" name="status" value={activeStatus} />}
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="Search booking #, customer or package…"
            className="h-9 w-72 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
          />
        </form>
      </div>

      <div className="mt-5 overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Booking #</th>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Package</th>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 font-medium">Departure</th>
              <th className="px-4 py-3 font-medium">Total</th>
              <th className="px-4 py-3 font-medium">Paid</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {bookings.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-8 text-center text-muted-foreground">
                  No bookings here yet.
                </td>
              </tr>
            )}
            {bookings.map((b) => (
              <tr key={b.id} className="hover:bg-muted/30">
                <td className="px-4 py-3 font-medium text-foreground">
                  <Link href={`/admin/bookings/${b.id}`} className="hover:text-brand-blue-dark hover:underline">
                    {b.bookingNumber}
                  </Link>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{b.customer.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{b.packageTitle}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-foreground/70">
                    {BOOKING_TYPE_META[b.type as BookingType]?.label ?? b.type}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {b.departureDate ? formatDate(b.departureDate.toISOString()) : "—"}
                </td>
                <td className="px-4 py-3 text-muted-foreground">{formatPrice(b.totalAmount)}</td>
                <td className="px-4 py-3 text-muted-foreground">{formatPrice(b.amountPaid)}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${BOOKING_STATUS_META[b.status as BookingStatus].badgeClass}`}>
                    {BOOKING_STATUS_META[b.status as BookingStatus].label}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <AdminPagination
          basePath="/admin/bookings"
          page={page}
          pageCount={pageCount}
          searchParams={{ status: activeStatus, q }}
        />
      </div>
    </div>
  );
}
