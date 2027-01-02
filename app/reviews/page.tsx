import type { Metadata } from "next";
import { Star } from "lucide-react";
import { PageBanner } from "@/components/shared/page-banner";
import { ReviewGrid } from "@/components/shared/review-grid";
import { averageRating, getPublishedReviews } from "@/lib/db/reviews";
import { ComingSoon } from "@/components/shared/coming-soon";

export const metadata: Metadata = {
  title: "Traveller Reviews",
  description: "Read what travellers say about their trips with TheTripi.",
};

export const dynamic = "force-dynamic";

export default async function ReviewsPage() {
  const reviews = await getPublishedReviews();
  const average = averageRating(reviews);

  return (
    <div>
      <PageBanner
        eyebrow="Real travellers"
        title="Reviews"
        description="What travellers say after their trips with us."
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {average === null ? (
          <ComingSoon title="Traveller reviews coming soon" description="Reviews from our travellers will appear here." />
        ) : (
          <div className="mb-10 flex flex-wrap items-center justify-center gap-3 rounded-2xl bg-white px-6 py-4 shadow-sm ring-1 ring-foreground/10 sm:justify-between">
            <div className="flex items-center gap-2">
              <Star className="size-5 fill-brand-orange text-brand-orange" />
              <span className="font-heading text-lg font-bold text-navy">{average}</span>
            </div>
            <span className="text-sm text-muted-foreground">
              Based on {reviews.length} review{reviews.length === 1 ? "" : "s"}
            </span>
          </div>
        )}

        <ReviewGrid reviews={reviews} />
      </div>
    </div>
  );
}
