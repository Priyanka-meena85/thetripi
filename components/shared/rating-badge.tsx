import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function RatingBadge({
  rating,
  reviewCount,
  className,
}: {
  rating: number;
  reviewCount?: number;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-xs font-semibold text-navy",
        className
      )}
    >
      <Star className="size-3.5 fill-brand-orange text-brand-orange" />
      {rating.toFixed(1)}
      {reviewCount !== undefined && (
        <span className="font-normal text-muted-foreground">({reviewCount})</span>
      )}
    </span>
  );
}
