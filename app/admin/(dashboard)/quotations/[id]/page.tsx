import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Send, CheckCircle2, XCircle, ArrowRightCircle } from "lucide-react";
import { getQuotationById } from "@/lib/db/quotations";
import { sendQuotation, acceptQuotation, rejectQuotation, deleteQuotation, createBookingFromQuotation } from "@/lib/actions/quotations";
import { ActionButton } from "@/components/admin/action-button";
import { DeleteButton } from "@/components/admin/delete-button";
import { QUOTATION_STATUS_META, type QuotationStatus } from "@/lib/sales";
import { formatDate, formatPrice } from "@/lib/utils";


export const metadata: Metadata = { title: "Quotation" };
export const dynamic = "force-dynamic";

export default async function QuotationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const quotation = await getQuotationById(id);

  if (!quotation) notFound();

  const status = quotation.status as QuotationStatus;

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy">{quotation.quotationNumber}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{quotation.title}</p>
        </div>
        <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${QUOTATION_STATUS_META[status].badgeClass}`}>
          {QUOTATION_STATUS_META[status].label}
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
        <div className="flex flex-col gap-6">
          <div className="overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">Description</th>
                  <th className="px-4 py-3 font-medium">Qty</th>
                  <th className="px-4 py-3 font-medium">Unit price</th>
                  <th className="px-4 py-3 font-medium">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {quotation.items.map((item, i) => (
                  <tr key={i}>
                    <td className="px-4 py-3">{item.description}</td>
                    <td className="px-4 py-3 text-muted-foreground">{item.quantity}</td>
                    <td className="px-4 py-3 text-muted-foreground">{formatPrice(item.unitPrice)}</td>
                    <td className="px-4 py-3 font-medium text-foreground">{formatPrice(item.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex flex-col gap-1.5 border-t border-border bg-muted/30 p-4 text-sm">
              <div className="flex items-center justify-between text-foreground/70">
                <span>Subtotal</span>
                <span>{formatPrice(quotation.subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-foreground/70">
                <span>Tax ({quotation.taxPercent}%)</span>
                <span>{formatPrice(quotation.taxAmount)}</span>
              </div>
              <div className="flex items-center justify-between border-t border-border pt-1.5 font-semibold text-navy">
                <span>Total</span>
                <span>{formatPrice(quotation.total)}</span>
              </div>
            </div>
          </div>

          {quotation.notes && (
            <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
              <h2 className="font-heading text-base font-semibold text-navy">Internal notes</h2>
              <p className="mt-2 text-sm text-foreground/80">{quotation.notes}</p>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-6">
          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Customer</p>
            <p className="mt-1 text-sm font-medium text-foreground">{quotation.customer?.name ?? quotation.lead?.name ?? "—"}</p>
            {quotation.customer?.phone && <p className="text-xs text-muted-foreground">{quotation.customer.phone}</p>}

            {quotation.validUntil && (
              <p className="mt-4 text-xs text-muted-foreground">
                Valid until {formatDate(quotation.validUntil.toISOString())}
              </p>
            )}
            <p className="mt-1 text-xs text-muted-foreground">Created {formatDate(quotation.createdAt.toISOString())}</p>
          </div>

          <div className="flex flex-col gap-2">
            {status === "DRAFT" && (
              <>
                <ActionButton action={sendQuotation.bind(null, id)} variant="primary" size="md">
                  <Send className="size-4" />
                  Send to customer
                </ActionButton>
                <DeleteButton action={deleteQuotation.bind(null, id)} label="draft quotation" />
              </>
            )}
            {status === "SENT" && (
              <>
                <ActionButton action={acceptQuotation.bind(null, id)} variant="success" size="md">
                  <CheckCircle2 className="size-4" />
                  Mark accepted
                </ActionButton>
                <ActionButton action={rejectQuotation.bind(null, id)} variant="destructive" size="md">
                  <XCircle className="size-4" />
                  Mark rejected
                </ActionButton>
              </>
            )}
            {status === "ACCEPTED" &&
              (quotation.convertedBookingId ? (
                <Link
                  href={`/admin/bookings/${quotation.convertedBookingId}`}
                  className="flex items-center justify-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-navy-light"
                >
                  View booking
                </Link>
              ) : (
                <ActionButton action={createBookingFromQuotation.bind(null, id)} variant="primary" size="md">
                  <ArrowRightCircle className="size-4" />
                  Convert to booking
                </ActionButton>
              ))}
          </div>

          <Link href="/admin/quotations" className="text-sm font-medium text-muted-foreground hover:text-navy">
            ← Back to all quotations
          </Link>
        </div>
      </div>
    </div>
  );
}
