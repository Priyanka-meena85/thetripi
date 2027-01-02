"use client";

import { TripImage } from "@/components/shared/trip-image";
import Link from "next/link";
import { MapPin, Users, CalendarDays } from "lucide-react";
import type { TravelPackage } from "@/lib/data/packages";
import { CATEGORY_LABELS } from "@/lib/data/packages";
import { formatPrice, formatDateShort, formatDuration, cn } from "@/lib/utils";
import { RatingBadge } from "@/components/shared/rating-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { EnquiryForm } from "@/components/shared/enquiry-form";
import { TiltCard } from "@/components/shared/tilt-card";

const badgeStyles: Record<string, string> = {
  "Best Seller": "bg-brand-orange-ink text-white",
  "Early Bird": "bg-brand-blue text-navy",
  New: "bg-navy text-white",
  "Limited Seats": "bg-destructive text-destructive-foreground",
};

export function TripCard({
  pkg,
  className,
}: {
  pkg: TravelPackage;
  className?: string;
}) {
  const nextDeparture = pkg.startDates[0];

  return (
    <div
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-foreground/10 transition-[translate,box-shadow] duration-300 ease-[var(--ease-out-soft)] hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        className
      )}
    >
      <TiltCard className="aspect-[4/3] w-full overflow-hidden">
        <Link href={`/packages/${pkg.slug}`} className="absolute inset-0">
          <TripImage
            src={pkg.image}
            alt={pkg.title}
            fallbackSlug={pkg.slug}
            fill
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 90vw"
            className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          {pkg.badge && (
            <Badge className={cn("absolute top-3 left-3 border-0", badgeStyles[pkg.badge])}>
              {pkg.badge}
            </Badge>
          )}
          {pkg.seatsLeft !== undefined && pkg.seatsLeft <= 5 && (
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
              <Users className="size-3" />
              {pkg.seatsLeft} seats left
            </span>
          )}
        </Link>
      </TiltCard>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="size-3.5" />
            {pkg.destinationName}
          </span>
          <span className="rounded-full bg-brand-blue/15 px-2 py-0.5 font-medium text-brand-blue-dark">
            {CATEGORY_LABELS[pkg.categories[0]]}
          </span>
        </div>
        <Link href={`/packages/${pkg.slug}`}>
          <h3 className="font-heading text-base font-semibold text-navy leading-snug hover:underline">
            {pkg.title}
          </h3>
        </Link>
        <div className="flex items-center justify-between">
          {pkg.rating !== undefined ? (
            <RatingBadge rating={pkg.rating} reviewCount={pkg.reviewCount} />
          ) : (
            <span className="text-xs text-muted-foreground">{pkg.stays.map((s) => s.place).join(" · ")}</span>
          )}
          <span className="text-xs text-muted-foreground">{formatDuration(pkg.nights, pkg.days)}</span>
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>From {pkg.departureCity}</span>
          {nextDeparture && (
            <span className="flex items-center gap-1">
              <CalendarDays className="size-3.5" />
              Next: {formatDateShort(nextDeparture)}
            </span>
          )}
        </div>
        <div className="mt-auto pt-2">
          <div className="mb-3">
            {pkg.oldPrice && (
              <span className="mr-1.5 text-xs text-muted-foreground line-through">
                {formatPrice(pkg.oldPrice)}
              </span>
            )}
            {pkg.price !== undefined ? (
              <>
                {pkg.pricingTiers.length > 0 && <span className="text-xs text-muted-foreground">From </span>}
                <span className="font-heading text-lg font-bold text-navy">{formatPrice(pkg.price)}</span>
                <span className="text-xs text-muted-foreground"> /person</span>
              </>
            ) : (
              <span className="font-heading text-base font-semibold text-navy">Price on request</span>
            )}
          </div>
          <div className="flex gap-2">
            <Link href={`/packages/${pkg.slug}`} className="min-w-0 flex-1">
              <Button variant="outline" size="sm" className="w-full truncate">
                View Details
              </Button>
            </Link>
            <Dialog>
              <DialogTrigger
                render={
                  <Button
                    size="sm"
                    className="min-w-0 flex-1 shrink truncate bg-brand-orange-ink text-white hover:bg-brand-orange-dark"
                  />
                }
              >
                Book Now
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Book {pkg.title}</DialogTitle>
                  <DialogDescription>
                    Share your details and a trip expert will call you back to confirm your booking.
                  </DialogDescription>
                </DialogHeader>
                <EnquiryForm context={`book-now-${pkg.slug}`} compact />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </div>
  );
}
