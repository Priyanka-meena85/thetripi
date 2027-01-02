import type { Metadata } from "next";
import Link from "next/link";
import { getAllRefunds } from "@/lib/db/refunds";
import { getSession } from "@/lib/session";
import { approveRefund, rejectRefund, markRefundProcessed } from "@/lib/actions/refunds";
import { ActionButton } from "@/components/admin/action-button";
import { REFUND_STATUS_META, type RefundStatus } from "@/lib/sales";
import { formatDate, formatPrice } from "@/lib/utils";


export const metadata: Metadata = { title: "Refunds" };
export const dynamic = "force-dynamic";

const STATUS_PRIORITY: Record<string, number> = { REQUESTED: 0, APPROVED: 1, PROCESSED: 2, REJECTED: 3 };

export default async function RefundsPage() {
  const [refunds, session] = await Promise.all([getAllRefunds(), getSession()]);
  const isOwner = session?.role === "OWNER";

  const sorted = [...refunds].sort((a, b) => STATUS_PRIORITY[a.status] - STATUS_PRIORITY[b.status]);

  return (
    <div>
      <div>
        <h1 className="font-heading text-2xl font-bold text-navy">Refunds</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {refunds.length} refund{refunds.length === 1 ? "" : "s"}
          {!isOwner && " — only the owner can approve, reject or process a refund"}
        </p>
      </div>

      <div className="mt-5 overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Booking</th>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Amount</th>
              <th className="px-4 py-3 font-medium">Reason</th>
              <th className="px-4 py-3 font-medium">Requested</th>
              <th className="px-4 py-3 font-medium">Status</th>
              {isOwner && <th className="px-4 py-3 font-medium">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {sorted.length === 0 && (
              <tr>
                <td colSpan={isOwner ? 7 : 6} className="px-4 py-8 text-center text-muted-foreground">
                  No refund requests yet.
                </td>
              </tr>
            )}
            {sorted.map((r) => (
              <tr key={r.id} className="hover:bg-muted/30">
                <td className="px-4 py-3 font-medium text-foreground">
                  <Link href={`/admin/bookings/${r.booking.id}`} className="hover:text-brand-blue-dark hover:underline">
                    {r.booking.bookingNumber}
                  </Link>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{r.booking.customer.name}</td>
                <td className="px-4 py-3 font-medium text-foreground">{formatPrice(r.amount)}</td>
                <td className="px-4 py-3 max-w-xs truncate text-muted-foreground">{r.reason}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  {r.requestedBy?.name ?? "—"} · {formatDate(r.createdAt.toISOString())}
                </td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${REFUND_STATUS_META[r.status as RefundStatus].badgeClass}`}>
                    {REFUND_STATUS_META[r.status as RefundStatus].label}
                  </span>
                </td>
                {isOwner && (
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {r.status === "REQUESTED" && (
                        <>
                          <ActionButton action={approveRefund.bind(null, r.id)} variant="success">
                            Approve
                          </ActionButton>
                          <ActionButton action={rejectRefund.bind(null, r.id)} variant="destructive">
                            Reject
                          </ActionButton>
                        </>
                      )}
                      {r.status === "APPROVED" && (
                        <ActionButton action={markRefundProcessed.bind(null, r.id)} variant="primary">
                          Mark processed
                        </ActionButton>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
