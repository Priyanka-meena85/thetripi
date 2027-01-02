import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { updateDestination } from "@/lib/actions/destinations";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ImageUpload } from "@/components/admin/image-upload";
import { Textarea } from "@/components/ui/textarea";

import { SubmitButton } from "@/components/admin/submit-button";

export const metadata: Metadata = { title: "Destination" };
export const dynamic = "force-dynamic";

export default async function EditDestinationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const destination = await prisma.destination.findUnique({ where: { id } });

  if (!destination) notFound();

  const updateDestinationWithId = updateDestination.bind(null, id);

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">Edit destination</h1>
      <p className="mt-1 text-sm text-muted-foreground">Update this destination&rsquo;s listing.</p>

      <form action={updateDestinationWithId} className="mt-6 flex max-w-lg flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="name">Name</Label>
            <Input id="name" name="name" defaultValue={destination.name} required />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="slug">Slug</Label>
            <Input id="slug" name="slug" defaultValue={destination.slug} required />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="region">Region</Label>
            <select
              id="region"
              name="region"
              defaultValue={destination.region}
              className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <option value="india">India</option>
              <option value="international">International</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="country">Country</Label>
            <Input id="country" name="country" defaultValue={destination.country} required />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="image">Image URL (optional)</Label>
          <Input id="image" name="image" defaultValue={destination.image ?? undefined} placeholder="Blank = photos coming soon" />
          <ImageUpload kind="destination" slug={destination.slug} target="image" label="Upload photo" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="startingPrice">Starting price ₹ (optional)</Label>
          <Input
            id="startingPrice"
            name="startingPrice"
            type="number"
            min={0}
            defaultValue={destination.startingPrice ?? undefined}
            placeholder="Blank = price on request"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="tagline">Tagline</Label>
          <Input id="tagline" name="tagline" defaultValue={destination.tagline} required />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="overview">Overview</Label>
          <Textarea id="overview" name="overview" rows={4} defaultValue={destination.overview} required />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="bestTimeToVisit">Best time to visit (optional)</Label>
          <Input
            id="bestTimeToVisit"
            name="bestTimeToVisit"
            defaultValue={destination.bestTimeToVisit ?? undefined}
            placeholder="Optional"
          />
        </div>
        <div className="mt-2 flex items-center gap-3">
          <SubmitButton className="bg-navy text-white hover:bg-navy-light">
            Save changes
          </SubmitButton>
          <Link href="/admin/destinations" className="text-sm font-medium text-muted-foreground hover:text-navy">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
