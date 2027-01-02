import type { Metadata } from "next";
import Link from "next/link";
import { createDestination } from "@/lib/actions/destinations";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ImageUpload } from "@/components/admin/image-upload";
import { Textarea } from "@/components/ui/textarea";

import { SubmitButton } from "@/components/admin/submit-button";

export const metadata: Metadata = { title: "New destination" };
export default function NewDestinationPage() {
  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">Add destination</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Add a destination to the public Destinations directory.
      </p>

      <form action={createDestination} className="mt-6 flex max-w-lg flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="name">Name</Label>
            <Input id="name" name="name" required />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="slug">Slug</Label>
            <Input id="slug" name="slug" placeholder="e.g. himachal-pradesh" required />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="region">Region</Label>
            <select
              id="region"
              name="region"
              defaultValue="india"
              className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <option value="india">India</option>
              <option value="international">International</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="country">Country</Label>
            <Input id="country" name="country" required />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="image">Image URL (optional)</Label>
          <Input id="image" name="image" placeholder="https://... (blank = photos coming soon)" />
          <ImageUpload kind="destination" target="image" label="Upload photo" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="startingPrice">Starting price ₹ (optional)</Label>
          <Input id="startingPrice" name="startingPrice" type="number" min={0} placeholder="Blank = price on request" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="tagline">Tagline</Label>
          <Input id="tagline" name="tagline" required />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="overview">Overview</Label>
          <Textarea id="overview" name="overview" rows={4} required />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="bestTimeToVisit">Best time to visit (optional)</Label>
          <Input id="bestTimeToVisit" name="bestTimeToVisit" placeholder="Optional" />
        </div>
        <div className="mt-2 flex items-center gap-3">
          <SubmitButton className="bg-navy text-white hover:bg-navy-light">
            Add destination
          </SubmitButton>
          <Link href="/admin/destinations" className="text-sm font-medium text-muted-foreground hover:text-navy">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
