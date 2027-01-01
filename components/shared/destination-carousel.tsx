"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { DestinationCard } from "@/components/shared/destination-card";
import { SectionHeading } from "@/components/shared/section-heading";
import type { Destination } from "@prisma/client";

export function DestinationCarousel({
  eyebrow,
  title,
  description,
  items,
  viewAllHref,
  packageCounts,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  items: Destination[];
  viewAllHref: string;
  packageCounts?: Record<string, number>;
}) {
  return (
    <Carousel opts={{ align: "start" }} className="w-full">
      <div className="mb-6 flex items-end justify-between gap-4">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          viewAllHref={viewAllHref}
        />
        {/* Arrows only where there is something to scroll to: 3 cards fit from sm, 5 from lg. */}
        {items.length > 3 && (
          <div className={`hidden shrink-0 items-center gap-2 sm:flex ${items.length <= 5 ? "lg:hidden" : ""}`}>
            <CarouselPrevious size="icon" className="static size-11 translate-x-0 translate-y-0" />
            <CarouselNext size="icon" className="static size-11 translate-x-0 translate-y-0" />
          </div>
        )}
      </div>
      <CarouselContent>
        {items.map((destination) => (
          <CarouselItem key={destination.slug} className="basis-[65%] sm:basis-1/3 lg:basis-1/5">
            <DestinationCard destination={destination} packageCount={packageCounts?.[destination.slug]} />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
