import type { Metadata } from "next";
import Link from "next/link";
import { createCampaign } from "@/lib/actions/campaigns";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { SubmitButton } from "@/components/admin/submit-button";

export const metadata: Metadata = { title: "New campaign" };
export default function NewCampaignPage() {
  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">New campaign</h1>
      <p className="mt-1 text-sm text-muted-foreground">Track a marketing push and the leads it brings in.</p>

      <form action={createCampaign} className="mt-6 flex max-w-lg flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="name">Campaign name</Label>
          <Input id="name" name="name" placeholder="e.g. Republic Day Sale" required />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="channel">Channel</Label>
          <Input id="channel" name="channel" placeholder="e.g. Instagram, Google Ads, Referral, Email" required />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="startDate">Start date (optional)</Label>
            <Input id="startDate" name="startDate" type="date" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="endDate">End date (optional)</Label>
            <Input id="endDate" name="endDate" type="date" />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="notes">Notes (optional)</Label>
          <Textarea id="notes" name="notes" rows={2} />
        </div>
        <div className="mt-2 flex items-center gap-3">
          <SubmitButton className="bg-navy text-white hover:bg-navy-light">
            Create campaign
          </SubmitButton>
          <Link href="/admin/campaigns" className="text-sm font-medium text-muted-foreground hover:text-navy">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
