import type { Metadata } from "next";
import { getReportSummary, getBookingsInRange } from "@/lib/db/reports";
import { BOOKING_STATUS_META, BOOKING_TYPE_META, type BookingStatus, type BookingType } from "@/lib/sales";
import { ExportCsvButton } from "@/components/admin/export-csv-button";
import { formatDate, formatPrice } from "@/lib/utils";


export const metadata: Metadata = { title: "Reports" };
export const dynamic = "force-dynamic";

function startOfMonth() {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

export default async function ReportsPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; to?: string }>;
}) {
  const { from: fromParam, to: toParam } = await searchParams;
  const from = fromParam ? new Date(fromParam) : startOfMonth();
  const to = toParam ? new Date(`${toParam}T23:59:59`) : new Date();

  const [summary, bookings] = await Promise.all([
    getReportSummary({ from, to }),
    getBookingsInRange({ from, to }),
  ]);

  const fromValue = from.toISOString().slice(0, 10);
  const toValue = to.toISOString().slice(0, 10);

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">Reports</h1>
      <p className="mt-1 text-sm text-muted-foreground">Revenue, leads and bookings summary for a date range.</p>

      <form className="mt-5 flex flex-wrap items-end gap-3">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="from" className="text-xs font-medium text-muted-foreground">
            From
          </label>
          <input
            id="from"
            name="from"
            type="date"
            defaultValue={fromValue}
            className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="to" className="text-xs font-medium text-muted-foreground">
            To
          </label>
          <input
            id="to"
            name="to"
            type="date"
            defaultValue={toValue}
            className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none"
          />
        </div>
        <button type="submit" className="h-9 rounded-lg bg-navy px-4 text-sm font-semibold text-white hover:bg-navy-light">
          Apply
        </button>
      </form>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-5">
        <KpiTile label="Revenue" value={formatPrice(summary.revenue)} />
        <KpiTile label="New leads" value={String(summary.newLeads)} />
        <KpiTile label="Converted leads" value={String(summary.convertedLeads)} />
        <KpiTile label="New bookings" value={String(summary.newBookings)} />
        <KpiTile label="New customers" value={String(summary.newCustomers)} />
      </div>

      <div className="mt-6 flex items-center justify-between">
        <h2 className="font-heading text-base font-semibold text-navy">Bookings in range</h2>
        <ExportCsvButton
          filename="report-bookings.csv"
          rows={bookings.map((b) => ({
            "Booking #": b.bookingNumber,
            Customer: b.customer.name,
            Type: BOOKING_TYPE_META[b.type as BookingType]?.label ?? b.type,
            Total: b.totalAmount,
            Paid: b.amountPaid,
            Status: BOOKING_STATUS_META[b.status as BookingStatus].label,
            Created: b.createdAt.toISOString(),
          }))}
        />
      </div>

      <div className="mt-3 overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Booking #</th>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Total</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {bookings.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">
                  No bookings in this range.
                </td>
              </tr>
            )}
            {bookings.map((b) => (
              <tr key={b.id}>
                <td className="px-4 py-3 font-medium text-foreground">{b.bookingNumber}</td>
                <td className="px-4 py-3 text-muted-foreground">{b.customer.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{formatPrice(b.totalAmount)}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${BOOKING_STATUS_META[b.status as BookingStatus].badgeClass}`}
                  >
                    {BOOKING_STATUS_META[b.status as BookingStatus].label}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{formatDate(b.createdAt.toISOString())}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function KpiTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-white p-4 shadow-sm">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p className="mt-1 font-heading text-xl font-bold text-navy">{value}</p>
    </div>
  );
}
