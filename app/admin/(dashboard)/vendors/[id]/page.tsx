import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Phone, Mail, MapPin, Archive, ArchiveRestore } from "lucide-react";
import { getVendorById } from "@/lib/db/vendors";
import { archiveVendor, restoreVendor, recordVendorPayment, markVendorPaymentPaid } from "@/lib/actions/vendors";
import { ActionButton } from "@/components/admin/action-button";
import { Input } from "@/components/ui/input";
import { VENDOR_PAYMENT_STATUSES, type VendorPaymentStatus } from "@/lib/sales";
import { formatDate, formatPrice } from "@/lib/utils";

import { SubmitButton } from "@/components/admin/submit-button";

export const metadata: Metadata = { title: "Vendor" };
export const dynamic = "force-dynamic";

const STATUS_BADGE: Record<VendorPaymentStatus, string> = {
  PENDING: "bg-amber-100 text-amber-700",
  PAID: "bg-emerald-100 text-emerald-700",
};

export default async function VendorDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const vendor = await getVendorById(id);

  if (!vendor) notFound();

  const recordPaymentWithId = recordVendorPayment.bind(null, id);

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy">{vendor.name}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{vendor.category}</p>
        </div>
        {vendor.isArchived ? (
          <ActionButton action={restoreVendor.bind(null, id)} variant="success">
            <ArchiveRestore className="size-4" />
            Restore
          </ActionButton>
        ) : (
          <ActionButton
            action={archiveVendor.bind(null, id)}
            variant="destructive"
            confirmMessage="Archive this vendor? You can restore them later."
          >
            <Archive className="size-4" />
            Archive
          </ActionButton>
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-6">
          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <h2 className="font-heading text-base font-semibold text-navy">Contact</h2>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              {vendor.phone && (
                <p className="flex items-center gap-2 text-foreground/80">
                  <Phone className="size-4 text-brand-blue-dark" /> {vendor.phone}
                </p>
              )}
              {vendor.email && (
                <p className="flex items-center gap-2 text-foreground/80">
                  <Mail className="size-4 text-brand-blue-dark" /> {vendor.email}
                </p>
              )}
              {vendor.address && (
                <p className="flex items-center gap-2 text-foreground/80">
                  <MapPin className="size-4 text-brand-blue-dark" /> {vendor.address}
                </p>
              )}
            </div>
            {vendor.notes && <p className="mt-3 rounded-lg bg-muted/50 p-3 text-sm text-foreground/80">{vendor.notes}</p>}
          </div>

          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <h2 className="font-heading text-base font-semibold text-navy">Payments</h2>
            <form action={recordPaymentWithId} className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
              <Input name="amount" type="number" min={1} placeholder="Amount ₹" required />
              <select
                name="status"
                defaultValue="PENDING"
                className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none"
              >
                {VENDOR_PAYMENT_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s === "PAID" ? "Paid" : "Pending"}
                  </option>
                ))}
              </select>
              <Input name="dueDate" type="date" />
              <Input name="note" placeholder="Note (optional)" />
              <SubmitButton size="sm" className="bg-navy text-white hover:bg-navy-light">
                Record
              </SubmitButton>
            </form>

            <div className="mt-4 flex flex-col gap-2">
              {vendor.payments.length === 0 && <p className="text-sm text-muted-foreground">No payments recorded yet.</p>}
              {vendor.payments.map((p) => (
                <div key={p.id} className="flex items-center justify-between rounded-lg border border-border p-3 text-sm">
                  <div>
                    <p className="font-medium text-foreground">{formatPrice(p.amount)}</p>
                    <p className="text-xs text-muted-foreground">
                      {p.recordedBy?.name ?? "Unknown"} · {formatDate(p.createdAt.toISOString())}
                      {p.dueDate ? ` · Due ${formatDate(p.dueDate.toISOString())}` : ""}
                    </p>
                    {p.note && <p className="text-xs text-muted-foreground">{p.note}</p>}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${STATUS_BADGE[p.status as VendorPaymentStatus]}`}>
                      {p.status === "PAID" ? "Paid" : "Pending"}
                    </span>
                    {p.status === "PENDING" && (
                      <ActionButton action={markVendorPaymentPaid.bind(null, p.id, id)} variant="success">
                        Mark paid
                      </ActionButton>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <Link href="/admin/vendors" className="text-sm font-medium text-muted-foreground hover:text-navy">
            ← Back to all vendors
          </Link>
        </div>
      </div>
    </div>
  );
}
