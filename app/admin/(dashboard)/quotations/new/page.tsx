import type { Metadata } from "next";
import Link from "next/link";
import { createQuotation } from "@/lib/actions/quotations";
import { getAllCustomers, getCustomerById } from "@/lib/db/customers";
import { QuotationItemsEditor } from "@/components/admin/quotation-items-editor";
import { CustomerSelect } from "@/components/admin/customer-select";
import { FlightRateLookup } from "@/components/admin/flight-rate-lookup";
import { Info } from "lucide-react";
import { BOOKING_TYPES, BOOKING_TYPE_META } from "@/lib/sales";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { SubmitButton } from "@/components/admin/submit-button";

export const metadata: Metadata = { title: "New quotation" };
export default async function NewQuotationPage({
  searchParams,
}: {
  searchParams: Promise<{ customerId?: string; leadId?: string }>;
}) {
  const { customerId, leadId } = await searchParams;
  const customers = await getAllCustomers();
  const selectedCustomer = customerId ? await getCustomerById(customerId) : null;
  const hasPreferences =
    selectedCustomer &&
    (selectedCustomer.budgetNotes || selectedCustomer.dietaryNotes || selectedCustomer.travelStyleNotes);

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">New quotation</h1>
      <p className="mt-1 text-sm text-muted-foreground">Build a quotation to send to a customer.</p>

      <form action={createQuotation} className="mt-6 flex max-w-2xl flex-col gap-4">
        {leadId && <input type="hidden" name="leadId" value={leadId} />}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="customerId">Customer</Label>
            <CustomerSelect customers={customers} defaultValue={customerId} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="type">Type</Label>
            <select
              id="type"
              name="type"
              defaultValue="PACKAGE"
              className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              {BOOKING_TYPES.map((t) => (
                <option key={t} value={t}>
                  {BOOKING_TYPE_META[t].label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {hasPreferences && (
          <div className="flex items-start gap-2 rounded-xl border border-brand-blue/30 bg-brand-blue/5 p-3 text-sm">
            <Info className="mt-0.5 size-4 shrink-0 text-brand-blue-dark" />
            <div className="flex flex-col gap-0.5 text-foreground/80">
              <p className="font-medium text-navy">Trip preferences for {selectedCustomer!.name}</p>
              {selectedCustomer!.budgetNotes && <p>Budget: {selectedCustomer!.budgetNotes}</p>}
              {selectedCustomer!.dietaryNotes && <p>Dietary: {selectedCustomer!.dietaryNotes}</p>}
              {selectedCustomer!.travelStyleNotes && <p>Travel style: {selectedCustomer!.travelStyleNotes}</p>}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="packageSlug">Package slug (optional)</Label>
          <Input id="packageSlug" name="packageSlug" placeholder="e.g. spiti-valley-circuit" />
        </div>

        <FlightRateLookup />

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="title">Title</Label>
          <Input id="title" name="title" placeholder="e.g. Spiti Valley Circuit — 4 travellers" required />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label>Line items</Label>
          <QuotationItemsEditor initialValue={[]} taxPercent={0} />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="validUntil">Valid until (optional)</Label>
            <Input id="validUntil" name="validUntil" type="date" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="notes">Internal notes (optional)</Label>
          <Textarea id="notes" name="notes" rows={2} />
        </div>

        <div className="mt-2 flex items-center gap-3">
          <SubmitButton className="bg-navy text-white hover:bg-navy-light">
            Create quotation
          </SubmitButton>
          <Link href="/admin/quotations" className="text-sm font-medium text-muted-foreground hover:text-navy">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
