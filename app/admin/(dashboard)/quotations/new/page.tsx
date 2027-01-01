import Link from "next/link";
import { createQuotation } from "@/lib/actions/quotations";
import { getAllCustomers } from "@/lib/db/customers";
import { QuotationItemsEditor } from "@/components/admin/quotation-items-editor";
import { BOOKING_TYPES, BOOKING_TYPE_META } from "@/lib/sales";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default async function NewQuotationPage({
  searchParams,
}: {
  searchParams: Promise<{ customerId?: string; leadId?: string }>;
}) {
  const { customerId, leadId } = await searchParams;
  const customers = await getAllCustomers();

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">New quotation</h1>
      <p className="mt-1 text-sm text-muted-foreground">Build a quotation to send to a customer.</p>

      <form action={createQuotation} className="mt-6 flex max-w-2xl flex-col gap-4">
        {leadId && <input type="hidden" name="leadId" value={leadId} />}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="packageSlug">Package slug (optional)</Label>
          <Input id="packageSlug" name="packageSlug" placeholder="e.g. spiti-valley-circuit" />
        </div>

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
          <Button type="submit" className="bg-navy text-white hover:bg-navy-light">
            Create quotation
          </Button>
          <Link href="/admin/quotations" className="text-sm font-medium text-muted-foreground hover:text-navy">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
