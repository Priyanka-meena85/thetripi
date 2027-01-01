import type { Metadata } from "next";
import { ShieldAlert } from "lucide-react";
import { PageBanner } from "@/components/shared/page-banner";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Payment Details | TheTripi",
  description: "Official bank account, UPI details and safe-payment guidance for TheTripi bookings.",
};

export default function PaymentDetailsPage() {
  return (
    <div>
      <PageBanner eyebrow="Pay safely" title="Payment Details" />
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="flex items-start gap-3 rounded-2xl bg-brand-orange/10 p-4 text-sm text-navy">
          <ShieldAlert className="mt-0.5 size-5 shrink-0 text-brand-orange" />
          Only pay through the bank account or UPI ID below, or the payment link sent from our
          official number {SITE.phoneDisplay}. We never ask for your card PIN, OTP, or full card
          number over call or WhatsApp.
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-foreground/10">
            <p className="text-xs font-semibold tracking-wide text-brand-blue-dark uppercase">Bank transfer</p>
            <dl className="mt-3 flex flex-col gap-2 text-sm">
              <div className="flex justify-between gap-3 border-b border-border/60 pb-2"><dt className="text-muted-foreground">Account name</dt><dd className="text-right font-medium text-navy">TheTripi Travels Pvt. Ltd.</dd></div>
              <div className="flex justify-between gap-3 border-b border-border/60 pb-2"><dt className="text-muted-foreground">Account number</dt><dd className="text-right font-medium text-navy">XXXXXXXX1234</dd></div>
              <div className="flex justify-between gap-3 border-b border-border/60 pb-2"><dt className="text-muted-foreground">IFSC code</dt><dd className="text-right font-medium text-navy">HDFC0001234</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Bank & branch</dt><dd className="text-right font-medium text-navy">HDFC Bank, Indiranagar</dd></div>
            </dl>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-foreground/10">
            <p className="text-xs font-semibold tracking-wide text-brand-blue-dark uppercase">UPI</p>
            <dl className="mt-3 flex flex-col gap-2 text-sm">
              <div className="flex justify-between gap-3 border-b border-border/60 pb-2"><dt className="text-muted-foreground">UPI ID</dt><dd className="text-right font-medium text-navy">pay@thetripi</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Registered name</dt><dd className="text-right font-medium text-navy">TheTripi Travels Pvt. Ltd.</dd></div>
            </dl>
          </div>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          Placeholder details — replace with the client&rsquo;s real registered account before this page goes live.
        </p>
      </div>
    </div>
  );
}
