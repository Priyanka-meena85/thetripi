import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getReviewById } from "@/lib/db/reviews";
import { updateReview } from "@/lib/actions/reviews";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { SubmitButton } from "@/components/admin/submit-button";

export const metadata: Metadata = { title: "Review" };
export const dynamic = "force-dynamic";

export default async function EditReviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const review = await getReviewById(id);

  if (!review) notFound();

  const updateReviewWithId = updateReview.bind(null, id);

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">Edit review</h1>
      <p className="mt-1 text-sm text-muted-foreground">Update this traveller testimonial.</p>

      <form action={updateReviewWithId} className="mt-6 flex max-w-lg flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="name">Traveller name</Label>
          <Input id="name" name="name" defaultValue={review.name} required />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="destination">Destination</Label>
            <Input id="destination" name="destination" defaultValue={review.destination} required />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="tripDate">Trip date</Label>
            <Input id="tripDate" name="tripDate" defaultValue={review.tripDate} required />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="rating">Rating (1–5)</Label>
          <Input id="rating" name="rating" type="number" min={1} max={5} defaultValue={review.rating} required />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="text">Review text</Label>
          <Textarea id="text" name="text" rows={4} defaultValue={review.text} required />
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" name="verified" defaultChecked={review.verified} /> Verified booking
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" name="isVideo" defaultChecked={review.isVideo} /> Video review
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" name="isPublished" defaultChecked={review.isPublished} /> Published
          </label>
        </div>
        <div className="mt-2 flex items-center gap-3">
          <SubmitButton className="bg-navy text-white hover:bg-navy-light">
            Save changes
          </SubmitButton>
          <Link href="/admin/reviews" className="text-sm font-medium text-muted-foreground hover:text-navy">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
