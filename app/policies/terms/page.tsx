import type { Metadata } from "next";
import { PageBanner } from "@/components/shared/page-banner";

export const metadata: Metadata = { title: "Terms & Conditions | TheTripi" };

export default function TermsPage() {
  return (
    <div>
      <PageBanner title="Terms & Conditions" />
      <div className="mx-auto max-w-2xl px-4 py-12 text-sm leading-relaxed text-foreground/80 sm:px-6">
        <p className="text-xs text-muted-foreground">Last updated: 1 January 2027</p>
        <h2 className="mt-6 font-heading text-base font-semibold text-navy">Booking confirmation</h2>
        <p className="mt-2">
          A booking is confirmed only once the deposit amount is received and a confirmation message
          is sent from our official number or email.
        </p>
        <h2 className="mt-6 font-heading text-base font-semibold text-navy">Itinerary changes</h2>
        <p className="mt-2">
          Itineraries may change due to weather, local regulations or safety reasons. We&rsquo;ll always
          offer a comparable alternative where a planned activity isn&rsquo;t possible.
        </p>
        <h2 className="mt-6 font-heading text-base font-semibold text-navy">Traveller conduct</h2>
        <p className="mt-2">
          Travellers are expected to follow the trip captain&rsquo;s safety instructions. We reserve the
          right to remove a traveller from a group trip in case of conduct that endangers the group.
        </p>
        <h2 className="mt-6 font-heading text-base font-semibold text-navy">Liability</h2>
        <p className="mt-2">
          TheTripi acts as a facilitator between travellers and third-party service providers (hotels,
          transport, activity operators) and is not liable for delays or losses caused by those
          third parties beyond what is covered under applicable travel insurance.
        </p>
      </div>
    </div>
  );
}
