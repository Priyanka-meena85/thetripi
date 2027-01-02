import type { Metadata } from "next";
import { PageBanner } from "@/components/shared/page-banner";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <div>
      <PageBanner title="Privacy Policy" />
      <div className="mx-auto max-w-2xl px-4 py-12 text-sm leading-relaxed text-foreground/80 sm:px-6">
        <p className="text-xs text-muted-foreground">Last updated: 1 January 2027</p>
        <h2 className="mt-6 font-heading text-base font-semibold text-navy">Information we collect</h2>
        <p className="mt-2">
          When you enquire about a trip, book a package, or log in with your mobile number, we
          collect your name, mobile number, email address and trip preferences to process your
          request and provide support during your trip.
        </p>
        <h2 className="mt-6 font-heading text-base font-semibold text-navy">How we use it</h2>
        <p className="mt-2">
          We use your information to confirm bookings, send trip updates, and occasionally share
          relevant offers. We do not sell your personal information to third parties.
        </p>
        <h2 className="mt-6 font-heading text-base font-semibold text-navy">Data sharing</h2>
        <p className="mt-2">
          We share necessary details (name, ID proof, contact number) with hotels, transport
          partners and trip captains solely to fulfil your booking.
        </p>
        <h2 className="mt-6 font-heading text-base font-semibold text-navy">Contact</h2>
        <p className="mt-2">For any privacy-related questions, {SITE.email ? <>write to us at {SITE.email}.</> : <>send us a message from the <a href="/contact" className="underline">contact page</a>.</>}</p>
      </div>
    </div>
  );
}
