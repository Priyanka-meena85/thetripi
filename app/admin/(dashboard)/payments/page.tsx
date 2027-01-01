import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatDate, formatPrice } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function PaymentsPage() {
  const payments = await prisma.payment.findMany({
    orderBy: { createdAt: "desc" },
    include: { booking: { select: { id: true, bookingNumber: true, customer: { select: { name: true } } } }, recordedBy: { select: { name: true } } },
  });

  const total = payments.filter((p) => p.status === "SUCCESS").reduce((sum, p) => sum + p.amount, 0);

  return (
    <div>
      <div>
        <h1 className="font-heading text-2xl font-bold text-navy">Payments</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {payments.length} payment{payments.length === 1 ? "" : "s"} · {formatPrice(total)} total reconciled
        </p>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Booking</th>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Amount</th>
              <th className="px-4 py-3 font-medium">Method</th>
              <th className="px-4 py-3 font-medium">Recorded by</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {payments.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                  No payments recorded yet.
                </td>
              </tr>
            )}
            {payments.map((p) => (
              <tr key={p.id} className="hover:bg-muted/30">
                <td className="px-4 py-3 text-muted-foreground">{formatDate(p.createdAt.toISOString())}</td>
                <td className="px-4 py-3 font-medium text-foreground">
                  <Link href={`/admin/bookings/${p.booking.id}`} className="hover:text-brand-blue-dark hover:underline">
                    {p.booking.bookingNumber}
                  </Link>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{p.booking.customer.name}</td>
                <td className="px-4 py-3 font-medium text-foreground">{formatPrice(p.amount)}</td>
                <td className="px-4 py-3 text-muted-foreground">{p.method.replace("_", " ")}</td>
                <td className="px-4 py-3 text-muted-foreground">{p.recordedBy?.name ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
