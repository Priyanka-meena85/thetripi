import type { Metadata } from "next";
import Link from "next/link";
import { createCustomer } from "@/lib/actions/customers";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { SubmitButton } from "@/components/admin/submit-button";

export const metadata: Metadata = { title: "New customer" };
export default function NewCustomerPage() {
  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">Add customer</h1>
      <p className="mt-1 text-sm text-muted-foreground">Create a customer profile directly.</p>

      <form action={createCustomer} className="mt-6 flex max-w-lg flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" required />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" name="phone" required />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email">Email (optional)</Label>
            <Input id="email" name="email" type="email" />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="address">Address (optional)</Label>
          <Textarea id="address" name="address" rows={2} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="tags">Tags (comma-separated, optional)</Label>
          <Input id="tags" name="tags" placeholder="e.g. VIP, Repeat customer" />
        </div>
        <div className="mt-2 flex items-center gap-3">
          <SubmitButton className="bg-navy text-white hover:bg-navy-light">
            Add customer
          </SubmitButton>
          <Link href="/admin/customers" className="text-sm font-medium text-muted-foreground hover:text-navy">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
