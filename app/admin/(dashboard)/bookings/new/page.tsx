import type { Metadata } from "next";
import Link from "next/link";
import { createBooking } from "@/lib/actions/bookings";
import { getAllCustomers } from "@/lib/db/customers";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BOOKING_TYPE_META, type BookingType } from "@/lib/sales";
import { getAllPackages } from "@/lib/db/packages";

/** What TheTripi sells; the older flight/hotel/visa types stay readable on old bookings. */
const OFFERED_TYPES: BookingType[] = ["GROUP_TRIP", "PACKAGE", "CUSTOM_HOLIDAY"];

import { SubmitButton } from "@/components/admin/submit-button";

export const metadata: Metadata = { title: "New booking" };
export default async function NewBookingPage({
  searchParams,
}: {
  searchParams: Promise<{ customerId?: string }>;
}) {
  const { customerId } = await searchParams;
  const [customers, packages] = await Promise.all([getAllCustomers(), getAllPackages()]);

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">New booking</h1>
      <p className="mt-1 text-sm text-muted-foreground">Create a booking directly, without a quotation.</p>

      <form action={createBooking} className="mt-6 flex max-w-lg flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="customerId">Customer</Label>
          <select
            id="customerId"
            name="customerId"
            defaultValue={customerId ?? ""}
            required
            className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <option value="" disabled>
              Select a customer…
            </option>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} · {c.phone}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="type">Booking type</Label>
          <select
            id="type"
            name="type"
            defaultValue="GROUP_TRIP"
            className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            {OFFERED_TYPES.map((t) => (
              <option key={t} value={t}>
                {BOOKING_TYPE_META[t].label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="packageSlug">Trip</Label>
          <select
            id="packageSlug"
            name="packageSlug"
            defaultValue=""
            className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <option value="">Custom trip (type a title below)</option>
            {packages.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="packageTitle">Custom trip title</Label>
          <Input id="packageTitle" name="packageTitle" placeholder="Only if the trip isn't in the list" />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="referenceNumber">Reference / PNR / confirmation number (optional)</Label>
          <Input id="referenceNumber" name="referenceNumber" placeholder="e.g. airline PNR, hotel confirmation #, visa application ref" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="travelers">Travellers</Label>
            <Input id="travelers" name="travelers" type="number" min={1} defaultValue={1} required />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="departureDate">Start date (optional)</Label>
            <Input id="departureDate" name="departureDate" type="date" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="serviceEndDate">End date (optional)</Label>
            <Input id="serviceEndDate" name="serviceEndDate" type="date" />
          </div>
        </div>
        <p className="-mt-2 text-xs text-muted-foreground">
          For a hotel: check-in / check-out. For a flight: departure / return. For a visa: travel date / validity end.
        </p>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="totalAmount">Total amount (₹)</Label>
          <Input id="totalAmount" name="totalAmount" type="number" min={0} required />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="notes">Notes (optional)</Label>
          <Textarea id="notes" name="notes" rows={2} />
        </div>

        <div className="mt-2 flex items-center gap-3">
          <SubmitButton className="bg-navy text-white hover:bg-navy-light">
            Create booking
          </SubmitButton>
          <Link href="/admin/bookings" className="text-sm font-medium text-muted-foreground hover:text-navy">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
