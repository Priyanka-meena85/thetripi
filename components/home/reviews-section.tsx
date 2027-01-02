import { Star, PlayCircle, BadgeCheck } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { averageRating, getPublishedReviews } from "@/lib/db/reviews";
import { ComingSoon } from "@/components/shared/coming-soon";

export async function ReviewsSection() {
  const reviews = await getPublishedReviews();
  const average = averageRating(reviews);

  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Real travellers"
              title="What Our Travellers Say"
              viewAllHref="/reviews"
              viewAllLabel="All reviews"
            />
            {average !== null && (
              <div className="flex items-center gap-2 rounded-xl bg-muted px-4 py-2">
                <Star className="size-5 fill-brand-orange text-brand-orange" />
                <span className="font-heading text-lg font-bold text-navy">{average}</span>
                <span className="text-sm text-muted-foreground">
                  ({reviews.length} review{reviews.length === 1 ? "" : "s"})
                </span>
              </div>
            )}
          </div>

          {reviews.length === 0 && <ComingSoon title="Traveller reviews coming soon" />}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <div key={review.id} className="flex flex-col gap-3 rounded-2xl bg-background p-5 ring-1 ring-foreground/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-9 items-center justify-center rounded-full bg-brand-blue/20 font-heading text-sm font-bold text-brand-blue-dark">
                      {review.name.charAt(0)}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-navy">{review.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {review.destination} &middot; {review.tripDate}
                      </p>
                    </div>
                  </div>
                  {review.isVideo && (
                    <span className="flex items-center gap-1 rounded-full bg-brand-orange/10 px-2 py-0.5 text-xs font-medium text-brand-orange">
                      <PlayCircle className="size-3.5" />
                      Video
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="size-3.5 fill-brand-orange text-brand-orange" />
                    ))}
                  </div>
                  {review.verified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                      <BadgeCheck className="size-3.5" />
                      Verified booking
                    </span>
                  )}
                </div>
                <p className="text-sm text-foreground/80">&ldquo;{review.text}&rdquo;</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
