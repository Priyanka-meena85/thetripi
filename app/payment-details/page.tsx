import type { Metadata } from "next";
import { ShieldAlert } from "lucide-react";
import { ComingSoon } from "@/components/shared/coming-soon";
import { PageBanner } from "@/components/shared/page-banner";

export const metadata: Metadata = {
  title: "Payment Details",
  description: "Official bank account, UPI details and safe-payment guidance for TheTripi bookings.",
};

export default function PaymentDetailsPage() {
  return (
    <div>
      <PageBanner eyebrow="Pay safely" title="Payment Details" />
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="flex items-start gap-3 rounded-2xl bg-brand-orange/10 p-4 text-sm text-navy">
          <ShieldAlert className="mt-0.5 size-5 shrink-0 text-brand-orange" />
          We never ask for your card PIN, OTP or full card number over call or WhatsApp.
        </div>
        <ComingSoon
          className="mt-8"
          title="Bank and UPI details coming soon"
          description="THE TRIPI TRAVELS LLP's official bank account and UPI ID will be listed here. Please don't pay any account that isn't shown on this page."
        />
      </div>
    </div>
  );
}
