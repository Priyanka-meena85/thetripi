"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { TripCard } from "@/components/shared/trip-card";
import { SectionHeading } from "@/components/shared/section-heading";
import type { TravelPackage } from "@/lib/data/packages";

export function TripCarousel({
  eyebrow,
  title,
  description,
  items,
  viewAllHref,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  items: TravelPackage[];
  viewAllHref?: string;
}) {
  return (
    <Carousel opts={{ align: "start" }} className="w-full">
      <div className="mb-6 flex items-end justify-between gap-4">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <CarouselPrevious className="static translate-x-0 translate-y-0" />
          <CarouselNext className="static translate-x-0 translate-y-0" />
        </div>
      </div>
      <CarouselContent>
        {items.map((pkg) => (
          <CarouselItem key={pkg.slug} className="basis-[80%] sm:basis-1/2 lg:basis-1/4">
            <TripCard pkg={pkg} className="h-full" />
          </CarouselItem>
        ))}
      </CarouselContent>
      {viewAllHref && (
        <div className="mt-6 flex justify-center">
          <a href={viewAllHref} className="text-sm font-semibold text-navy hover:text-brand-orange">
            View all →
          </a>
        </div>
      )}
    </Carousel>
  );
}
