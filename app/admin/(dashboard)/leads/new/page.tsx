import type { Metadata } from "next";
import { createLeadManual } from "@/lib/actions/leads";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";
import { prisma } from "@/lib/db";

import { SubmitButton } from "@/components/admin/submit-button";

export const metadata: Metadata = { title: "New lead" };
export default async function NewLeadPage() {
  const trips = await prisma.package.findMany({ orderBy: { title: "asc" }, select: { slug: true, title: true } });
  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">Add lead</h1>
      <p className="mt-1 text-sm text-muted-foreground">Log an enquiry received by phone, WhatsApp or walk-in.</p>

      <form action={createLeadManual} className="mt-6 flex max-w-lg flex-col gap-4">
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
          <Label htmlFor="packageSlug">Trip they asked about (optional)</Label>
          <select
            id="packageSlug"
            name="packageSlug"
            defaultValue=""
            className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <option value="">Not sure yet</option>
            {trips.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.title}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="message">Notes</Label>
          <Textarea id="message" name="message" rows={3} />
        </div>
        <div className="mt-2 flex items-center gap-3">
          <SubmitButton className="bg-navy text-white hover:bg-navy-light">
            Add lead
          </SubmitButton>
          <Link href="/admin/leads" className="text-sm font-medium text-muted-foreground hover:text-navy">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
