import type { Metadata } from "next";
import Link from "next/link";
import { Plus, Star, PlayCircle, Trash2 } from "lucide-react";
import { getAllReviews } from "@/lib/db/reviews";
import { togglePublishReview, deleteReview } from "@/lib/actions/reviews";
import { ActionButton } from "@/components/admin/action-button";
import { formatDate, cn } from "@/lib/utils";


export const metadata: Metadata = { title: "Reviews" };
export const dynamic = "force-dynamic";

export default async function AdminReviewsPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const { filter } = await searchParams;
  const showHidden = filter === "hidden";
  const allReviews = await getAllReviews();
  const reviews = allReviews.filter((r) => (showHidden ? !r.isPublished : r.isPublished));

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy">Reviews</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {allReviews.length} review{allReviews.length === 1 ? "" : "s"}
          </p>
        </div>
        <Link
          href="/admin/reviews/new"
          className="flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
        >
          <Plus className="size-4" />
          Add review
        </Link>
      </div>

      <div className="mt-5 flex gap-2">
        <Link
          href="/admin/reviews"
          className={cn(
            "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
            !showHidden ? "bg-navy text-white" : "bg-muted text-foreground/70 hover:bg-muted/70"
          )}
        >
          Published
        </Link>
        <Link
          href="/admin/reviews?filter=hidden"
          className={cn(
            "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
            showHidden ? "bg-navy text-white" : "bg-muted text-foreground/70 hover:bg-muted/70"
          )}
        >
          Hidden
        </Link>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.length === 0 && (
          <p className="text-sm text-muted-foreground">No reviews here yet.</p>
        )}
        {reviews.map((review) => (
          <div key={review.id} className="flex flex-col gap-3 rounded-2xl border border-border bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-navy">{review.name}</p>
                <p className="text-xs text-muted-foreground">
                  {review.destination} · {review.tripDate}
                </p>
              </div>
              {review.isVideo && <PlayCircle className="size-5 text-brand-orange" />}
            </div>
            <div className="flex gap-0.5">
              {Array.from({ length: review.rating }).map((_, i) => (
                <Star key={i} className="size-3.5 fill-brand-orange text-brand-orange" />
              ))}
            </div>
            <p className="line-clamp-3 text-sm text-foreground/80">&ldquo;{review.text}&rdquo;</p>
            <p className="text-xs text-muted-foreground">Added {formatDate(review.createdAt.toISOString())}</p>
            <div className="mt-1 flex items-center gap-2">
              <Link
                href={`/admin/reviews/${review.id}`}
                className="rounded-lg border border-input px-3 py-1.5 text-xs font-medium transition-colors hover:bg-muted"
              >
                Edit
              </Link>
              <ActionButton action={togglePublishReview.bind(null, review.id, !review.isPublished)} variant="outline">
                {review.isPublished ? "Hide" : "Publish"}
              </ActionButton>
              <ActionButton
                action={deleteReview.bind(null, review.id)}
                variant="destructive"
                confirmMessage="Delete this review permanently?"
              >
                <Trash2 className="size-3.5" />
                Delete
              </ActionButton>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
