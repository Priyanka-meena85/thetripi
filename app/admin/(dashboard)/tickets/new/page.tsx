import type { Metadata } from "next";
import Link from "next/link";
import { createTicket } from "@/lib/actions/tickets";
import { getAllCustomers } from "@/lib/db/customers";
import { TICKET_PRIORITIES, TICKET_PRIORITY_META } from "@/lib/tickets";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { SubmitButton } from "@/components/admin/submit-button";

export const metadata: Metadata = { title: "New ticket" };
export default async function NewTicketPage({
  searchParams,
}: {
  searchParams: Promise<{ customerId?: string }>;
}) {
  const { customerId } = await searchParams;
  const customers = await getAllCustomers();

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">New ticket</h1>
      <p className="mt-1 text-sm text-muted-foreground">Log a support issue or request.</p>

      <form action={createTicket} className="mt-6 flex max-w-lg flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="customerId">Customer (optional)</Label>
          <select
            id="customerId"
            name="customerId"
            defaultValue={customerId ?? ""}
            className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <option value="">No customer linked</option>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} · {c.phone}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="subject">Subject</Label>
          <Input id="subject" name="subject" required />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="priority">Priority</Label>
          <select
            id="priority"
            name="priority"
            defaultValue="NORMAL"
            className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            {TICKET_PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {TICKET_PRIORITY_META[p].label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="description">Description</Label>
          <Textarea id="description" name="description" rows={4} required />
        </div>
        <div className="mt-2 flex items-center gap-3">
          <SubmitButton className="bg-navy text-white hover:bg-navy-light">
            Create ticket
          </SubmitButton>
          <Link href="/admin/tickets" className="text-sm font-medium text-muted-foreground hover:text-navy">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
