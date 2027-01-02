import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { FileText, Ban } from "lucide-react";
import { getBookingById } from "@/lib/db/bookings";
import { getAllUsers } from "@/lib/db/users";
import { getSession } from "@/lib/session";
import {
  assignBooking,
  recordPayment,
  generateInvoice,
  cancelInvoice,
} from "@/lib/actions/bookings";
import { requestRefund, approveRefund, rejectRefund, markRefundProcessed } from "@/lib/actions/refunds";
import { BookingStatusSelect } from "@/components/admin/booking-status-select";
import { AssignSelect } from "@/components/admin/assign-select";
import { ActionButton } from "@/components/admin/action-button";
import { PaymentLinkButton } from "@/components/admin/payment-link-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PAYMENT_METHODS, REFUND_STATUS_META, BOOKING_TYPE_META, type BookingStatus, type RefundStatus, type BookingType } from "@/lib/sales";
import { formatDate, formatPrice } from "@/lib/utils";

import { SubmitButton } from "@/components/admin/submit-button";
import { PhoneLinks } from "@/components/admin/phone-links";

export const metadata: Metadata = { title: "Booking" };
export const dynamic = "force-dynamic";

export default async function BookingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [booking, users, session] = await Promise.all([getBookingById(id), getAllUsers(), getSession()]);

  if (!booking) notFound();

  const isOwner = session?.role === "OWNER";
  const amountDue = Math.max(booking.totalAmount - booking.amountPaid, 0);
  const recordPaymentWithId = recordPayment.bind(null, id);
  const requestRefundWithId = requestRefund.bind(null, id);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy">{booking.bookingNumber}</h1>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            {booking.customer.name} · {booking.packageTitle}
            <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-foreground/70">
              {BOOKING_TYPE_META[booking.type as BookingType]?.label ?? booking.type}
            </span>
          </p>
        </div>
        <BookingStatusSelect bookingId={id} status={booking.status as BookingStatus} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-6">
          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <h2 className="font-heading text-base font-semibold text-navy">Trip details</h2>
            <div className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
              <div>
                <p className="text-xs text-muted-foreground">Travellers</p>
                <p className="font-medium text-foreground">{booking.travelers}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Start date</p>
                <p className="font-medium text-foreground">
                  {booking.departureDate ? formatDate(booking.departureDate.toISOString()) : "—"}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">End date</p>
                <p className="font-medium text-foreground">
                  {booking.serviceEndDate ? formatDate(booking.serviceEndDate.toISOString()) : "—"}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total</p>
                <p className="font-medium text-foreground">{formatPrice(booking.totalAmount)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Paid / Due</p>
                <p className="font-medium text-foreground">
                  {formatPrice(booking.amountPaid)} / {formatPrice(amountDue)}
                </p>
              </div>
              {booking.referenceNumber && (
                <div>
                  <p className="text-xs text-muted-foreground">Reference / PNR</p>
                  <p className="font-medium text-foreground">{booking.referenceNumber}</p>
                </div>
              )}
            </div>
            {booking.notes && <p className="mt-3 rounded-lg bg-muted/50 p-3 text-sm text-foreground/80">{booking.notes}</p>}
          </div>

          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-base font-semibold text-navy">Payments</h2>
              <PaymentLinkButton bookingId={id} amountDue={amountDue} />
            </div>
            <form action={recordPaymentWithId} className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Input name="amount" type="number" min={1} placeholder="Amount ₹" required />
              <select
                name="method"
                defaultValue="CASH"
                className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none"
              >
                {PAYMENT_METHODS.map((m) => (
                  <option key={m} value={m}>
                    {m.replace("_", " ")}
                  </option>
                ))}
              </select>
              <Input name="reference" placeholder="Reference (optional)" />
              <SubmitButton size="sm" className="bg-navy text-white hover:bg-navy-light">
                Record payment
              </SubmitButton>
            </form>

            <div className="mt-4 flex flex-col gap-2">
              {booking.payments.length === 0 && <p className="text-sm text-muted-foreground">No payments recorded yet.</p>}
              {booking.payments.map((p) => (
                <div key={p.id} className="flex items-center justify-between rounded-lg border border-border p-3 text-sm">
                  <div>
                    <p className="font-medium text-foreground">{formatPrice(p.amount)}</p>
                    <p className="text-xs text-muted-foreground">
                      {p.method.replace("_", " ")} · {p.recordedBy?.name ?? "Unknown"} · {formatDate(p.createdAt.toISOString())}
                    </p>
                  </div>
                  {p.reference && <span className="text-xs text-muted-foreground">Ref: {p.reference}</span>}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-base font-semibold text-navy">Invoices</h2>
              <ActionButton action={generateInvoice.bind(null, id)} variant="primary">
                <FileText className="size-3.5" />
                Generate invoice
              </ActionButton>
            </div>
            <div className="mt-3 flex flex-col gap-2">
              {booking.invoices.length === 0 && <p className="text-sm text-muted-foreground">No invoices generated yet.</p>}
              {booking.invoices.map((inv) => (
                <div key={inv.id} className="flex items-center justify-between rounded-lg border border-border p-3 text-sm">
                  <div>
                    <p className="font-medium text-foreground">
                      {inv.invoiceNumber}
                      {inv.status === "CANCELLED" && (
                        <span className="ml-2 rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-medium text-rose-700">
                          Cancelled
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatPrice(inv.total)} · Issued {formatDate(inv.issuedAt.toISOString())}
                    </p>
                  </div>
                  {isOwner && inv.status === "ISSUED" && (
                    <ActionButton
                      action={cancelInvoice.bind(null, inv.id, id)}
                      variant="destructive"
                      confirmMessage="Cancel this invoice? It will be kept for records but marked cancelled."
                    >
                      <Ban className="size-3.5" />
                      Cancel
                    </ActionButton>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <h2 className="font-heading text-base font-semibold text-navy">Refunds</h2>
            <form action={requestRefundWithId} className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-end">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="refundAmount">Amount ₹</Label>
                <Input id="refundAmount" name="amount" type="number" min={1} required />
              </div>
              <div className="flex flex-1 flex-col gap-1.5">
                <Label htmlFor="refundReason">Reason</Label>
                <Textarea id="refundReason" name="reason" rows={1} required />
              </div>
              <SubmitButton size="sm" variant="outline">
                Request refund
              </SubmitButton>
            </form>

            <div className="mt-4 flex flex-col gap-2">
              {booking.refunds.length === 0 && <p className="text-sm text-muted-foreground">No refunds requested.</p>}
              {booking.refunds.map((r) => (
                <div key={r.id} className="flex items-center justify-between rounded-lg border border-border p-3 text-sm">
                  <div>
                    <p className="font-medium text-foreground">{formatPrice(r.amount)}</p>
                    <p className="text-xs text-muted-foreground">
                      {r.reason} · requested by {r.requestedBy?.name ?? "Unknown"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${REFUND_STATUS_META[r.status as RefundStatus].badgeClass}`}
                    >
                      {REFUND_STATUS_META[r.status as RefundStatus].label}
                    </span>
                    {isOwner && r.status === "REQUESTED" && (
                      <>
                        <ActionButton action={approveRefund.bind(null, r.id)} variant="success">
                          Approve
                        </ActionButton>
                        <ActionButton action={rejectRefund.bind(null, r.id)} variant="destructive">
                          Reject
                        </ActionButton>
                      </>
                    )}
                    {isOwner && r.status === "APPROVED" && (
                      <ActionButton action={markRefundProcessed.bind(null, r.id)} variant="primary">
                        Mark processed
                      </ActionButton>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Customer</p>
            <Link href={`/admin/customers/${booking.customer.id}`} className="mt-1 block text-sm font-medium text-brand-blue-dark hover:underline">
              {booking.customer.name}
            </Link>
            <div className="mt-1 text-xs"><PhoneLinks phone={booking.customer.phone} compact /></div>

            <p className="mt-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Assigned to</p>
            <div className="mt-2">
              <AssignSelect id={id} assignedToId={booking.assignedToId} staff={users} action={assignBooking} />
            </div>

            <p className="mt-4 text-xs text-muted-foreground">Created {formatDate(booking.createdAt.toISOString())}</p>
          </div>

          <Link href="/admin/bookings" className="text-sm font-medium text-muted-foreground hover:text-navy">
            ← Back to all bookings
          </Link>
        </div>
      </div>
    </div>
  );
}
