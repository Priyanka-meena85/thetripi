import type { Metadata } from "next";
import { PageBanner } from "@/components/shared/page-banner";

export const metadata: Metadata = { title: "Cancellation & Refund Policy | TheTripi" };

const SLABS = [
  { window: "30+ days before departure", refund: "Full refund minus ₹1,000 processing fee" },
  { window: "15–29 days before departure", refund: "75% refund" },
  { window: "7–14 days before departure", refund: "50% refund" },
  { window: "Less than 7 days before departure", refund: "No refund" },
];

export default function CancellationRefundPage() {
  return (
    <div>
      <PageBanner title="Cancellation & Refund Policy" />
      <div className="mx-auto max-w-2xl px-4 py-12 text-sm leading-relaxed text-foreground/80 sm:px-6">
        <p className="text-xs text-muted-foreground">Last updated: 1 January 2027</p>
        <p className="mt-4">
          Cancellation refunds are calculated based on how far ahead of the departure date you cancel:
        </p>
        <div className="mt-4 overflow-hidden rounded-xl ring-1 ring-foreground/10">
          <table className="w-full text-sm">
            <thead className="bg-muted text-left">
              <tr>
                <th className="px-4 py-2.5 font-semibold text-navy">Cancellation window</th>
                <th className="px-4 py-2.5 font-semibold text-navy">Refund</th>
              </tr>
            </thead>
            <tbody>
              {SLABS.map((slab) => (
                <tr key={slab.window} className="border-t border-border">
                  <td className="px-4 py-2.5">{slab.window}</td>
                  <td className="px-4 py-2.5">{slab.refund}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4">
          Refunds are processed to the original payment method within 7–10 business days. Visa fees,
          train/flight tickets and non-refundable hotel bookings are excluded from all refund slabs.
        </p>
      </div>
    </div>
  );
}
