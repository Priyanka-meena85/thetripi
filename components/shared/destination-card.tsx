import { TripImage } from "@/components/shared/trip-image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Destination } from "@prisma/client";
import { formatPrice } from "@/lib/utils";
import { TiltCard } from "@/components/shared/tilt-card";

export function DestinationCard({
  destination,
  packageCount = 0,
}: {
  destination: Destination;
  packageCount?: number;
}) {

  return (
    <TiltCard className="aspect-[4/5] w-full overflow-hidden rounded-2xl">
      <Link href={`/destinations/${destination.slug}`} className="absolute inset-0 block">
        <TripImage
          src={destination.image}
          alt={destination.name}
          fallbackSlug={destination.slug}
          fill
          sizes="(min-width: 1024px) 260px, (min-width: 640px) 40vw, 80vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        {packageCount > 0 && (
          <span className="absolute top-3 right-3 rounded-full bg-black/55 px-2 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
            {packageCount} {packageCount === 1 ? "package" : "packages"}
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-4">
          <div>
            <p className="font-heading text-base font-semibold text-white">
              {destination.name}
            </p>
            <p className="text-xs text-white/70">{destination.country}</p>
            {destination.startingPrice !== null && (
              <p className="text-xs text-white/80">From {formatPrice(destination.startingPrice)}</p>
            )}
          </div>
          <span className="inline-flex w-fit items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-navy transition-colors group-hover:bg-brand-orange-ink group-hover:text-white">
            Explore Destination
            <ArrowUpRight className="size-3.5" />
          </span>
        </div>
      </Link>
    </TiltCard>
  );
}
