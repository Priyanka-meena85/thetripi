import { TripImage } from "@/components/shared/trip-image";
import Link from "next/link";
import { format, parseISO } from "date-fns";
import { MapPin, Users, ArrowRight } from "lucide-react";
import type { UpcomingDeparture } from "@/lib/data/trips";
import { formatPriceOrRequest } from "@/lib/utils";

export function DepartureCard({ departure }: { departure: UpcomingDeparture }) {
  return (
    <Link
      href={`/packages/${departure.packageSlug}`}
      className="group flex gap-3 overflow-hidden rounded-2xl bg-white p-3 ring-1 ring-foreground/10 transition-shadow hover:shadow-lg"
    >
      <div className="relative size-24 shrink-0 overflow-hidden rounded-xl">
        <TripImage src={departure.image} alt={departure.title} fallbackSlug={departure.packageSlug} fill className="object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-brand-blue-dark">
          {format(parseISO(departure.date), "d MMM")} &rarr; {format(parseISO(departure.returnDate), "d MMM, EEE")}
        </p>
        <p className="truncate font-heading text-sm font-semibold text-navy">{departure.title}</p>
        <p className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="size-3" /> {departure.destination} &middot; {departure.nights}N
        </p>
        <p className="text-xs text-muted-foreground">
          Departs from {departure.departureCity}
          {departure.reportingTime && <> &middot; reporting {departure.reportingTime}</>}
        </p>
        {departure.note && <p className="truncate text-xs font-medium text-brand-orange-ink">{departure.note}</p>}
        <div className="mt-1 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-navy">{formatPriceOrRequest(departure.price)}</span>
            {departure.soldOut ? (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">Sold out</span>
            ) : departure.seatsLeft !== undefined && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Users className="size-3" /> {departure.seatsLeft} left
              </span>
            )}
          </div>
          <span className="flex items-center gap-1 text-xs font-semibold text-brand-orange opacity-0 transition-opacity group-hover:opacity-100">
            Book <ArrowRight className="size-3" />
          </span>
        </div>
      </div>
    </Link>
  );
}
