import type { Metadata } from "next";
import { Star } from "lucide-react";
import { PageBanner } from "@/components/shared/page-banner";
import { ReviewGrid } from "@/components/shared/review-grid";
import { getPublishedReviews } from "@/lib/db/reviews";
import { aggregateRating } from "@/lib/data/reviews";

export const metadata: Metadata = {
  title: "Traveller Reviews | TheTripi",
  description: "Read what travellers say about their trips with TheTripi.",
};

export const dynamic = "force-dynamic";

export default async function ReviewsPage() {
  const reviews = await getPublishedReviews();

  return (
    <div>
      <PageBanner
        eyebrow="Real travellers"
        title="Reviews"
        description="Honest, unedited feedback from people who've actually travelled with us."
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-center justify-center gap-3 rounded-2xl bg-white px-6 py-4 shadow-sm ring-1 ring-foreground/10 sm:justify-between">
          <div className="flex items-center gap-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-5 fill-brand-orange text-brand-orange" />
              ))}
            </div>
            <span className="font-heading text-lg font-bold text-navy">{aggregateRating.average}</span>
          </div>
          <span className="text-sm text-muted-foreground">
            Based on {aggregateRating.count.toLocaleString("en-IN")} reviews on {aggregateRating.source}
          </span>
        </div>

        <ReviewGrid reviews={reviews} />
      </div>
    </div>
  );
}
