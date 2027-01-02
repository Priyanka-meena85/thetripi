"use client";

import { useMemo, useRef, useState } from "react";
import { TripImage } from "@/components/shared/trip-image";
import Link from "next/link";
import { format, parseISO } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, ChevronLeft, ChevronRight, Users } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal, EASE_OUT_SOFT } from "@/components/shared/scroll-reveal";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";
import type { UpcomingDeparture } from "@/lib/data/trips";
import { formatPriceOrRequest } from "@/lib/utils";
import { RailButton } from "@/components/shared/rail-button";

type TripCard = {
  slug: string;
  title: string;
  destination: string;
  image?: string;
  nights: number;
  price?: number;
  departureCity: string;
  dates: { date: string; seatsLeft?: number }[];
};

/** One card per trip (not per date): the photo leads, the fixed departure dates ride on it as chips. */
function groupByTrip(departures: UpcomingDeparture[]): TripCard[] {
  const map = new Map<string, TripCard>();
  for (const d of departures) {
    const card =
      map.get(d.packageSlug) ??
      ({
        slug: d.packageSlug,
        title: d.title,
        destination: d.destination,
        image: d.image,
        nights: d.nights,
        price: d.price,
        departureCity: d.departureCity,
        dates: [],
      } satisfies TripCard);
    card.dates.push({ date: d.date, seatsLeft: d.seatsLeft });
    map.set(d.packageSlug, card);
  }
  // Soonest departure first
  return [...map.values()].sort((a, b) =>
    a.dates[0]!.date.localeCompare(b.dates[0]!.date),
  );
}

export function UpcomingTripsSection({
  departures,
}: {
  departures: UpcomingDeparture[];
}) {
  const trips = useMemo(() => groupByTrip(departures), [departures]);
  const places = useMemo(
    () => [...new Set(trips.map((t) => t.destination))],
    [trips],
  );
  const [place, setPlace] = useState<string>("All");
  const shown =
    place === "All" ? trips : trips.filter((t) => t.destination === place);
  const rail = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const scrollBy = (dir: 1 | -1) =>
    rail.current?.scrollBy({
      left: dir * rail.current.clientWidth * 0.8,
      behavior: reduced ? "auto" : "smooth",
    });

  if (trips.length === 0) {
    return (
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Departure calendar"
            title="Upcoming Group Trips"
            description="Fixed dates, small groups, leaving from Delhi."
          />
          <div className="mt-8 flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border bg-white px-6 py-10 text-center">
            <CalendarDays className="size-8 text-brand-blue-dark" aria-hidden />
            <p className="font-heading text-lg font-semibold text-navy">Departure dates coming soon</p>
            <p className="max-w-md text-sm text-muted-foreground">
              Our next fixed departures are being scheduled. Browse the trips now and ask us for the next date.
            </p>
            <Link
              href="/packages"
              className="mt-2 inline-flex min-h-11 items-center rounded-full bg-navy px-5 text-sm font-semibold text-white hover:bg-navy/90"
            >
              See all trips
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Departure calendar"
              title="Upcoming Group Trips"
              description="Fixed dates, small groups. Pick a departure and grab a seat before it fills up."
            />
            <div className="flex items-center gap-2">
              <Link
                href="/upcoming-trips"
                className="mr-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-navy hover:text-brand-orange-ink"
              >
                <CalendarDays className="size-4" />
                Full calendar
              </Link>
              <RailButton label="Previous trips" onClick={() => scrollBy(-1)}>
                <ChevronLeft className="size-5" />
              </RailButton>
              <RailButton label="Next trips" onClick={() => scrollBy(1)}>
                <ChevronRight className="size-5" />
              </RailButton>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter trips by destination"
            className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]"
          >
            {["All", ...places].map((p) => (
              <button
                key={p}
                role="tab"
                aria-selected={place === p}
                onClick={() => setPlace(p)}
                className={`min-h-10 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:outline-none ${
                  place === p
                    ? "border-navy bg-navy text-white"
                    : "border-border bg-white text-navy hover:border-navy/40"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* Rail: below lg it bleeds off the right edge so the next card peeks; from lg it sits inside the container and shows whole cards. */}
      <div
        ref={rail}
        className="mt-8 flex snap-x snap-mandatory scroll-pl-[max(1rem,calc((100%_-_80rem)/2_+_2rem))] gap-4 overflow-x-auto pr-4 pb-4 pl-[max(1rem,calc((100%_-_80rem)/2_+_2rem))] [scrollbar-width:none] sm:gap-5 lg:mx-auto lg:max-w-[calc(80rem_-_4rem)] lg:scroll-pl-0 lg:px-0 lg:[width:calc(100%_-_4rem)]"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((trip, i) => (
            <motion.div
              key={trip.slug}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{
                duration: 0.5,
                delay: Math.min(i * 0.05, 0.25),
                ease: EASE_OUT_SOFT,
              }}
              className="w-[78vw] max-w-[320px] shrink-0 snap-start sm:w-[300px] lg:w-[calc((100%_-_2.5rem)/3)] xl:w-[calc((100%_-_3.75rem)/4)]"
            >
              <TripPhotoCard trip={trip} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}

function TripPhotoCard({ trip }: { trip: TripCard }) {
  const next = trip.dates[0]!;
  const lowSeats = next.seatsLeft !== undefined && next.seatsLeft <= 4;
  return (
    <Link
      href={`/packages/${trip.slug}`}
      className="group relative block aspect-[4/5.4] overflow-hidden rounded-3xl bg-navy shadow-lg shadow-navy/10 focus-visible:ring-4 focus-visible:ring-brand-blue focus-visible:outline-none"
    >
      <TripImage
        src={trip.image}
        alt={`${trip.title}, ${trip.destination}`}
        fallbackSlug={trip.slug}
        fill
        sizes="(min-width: 640px) 300px, 78vw"
        className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
      />
      {/* Legibility: dark only where the words sit */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(10_26_48/0.45)_0%,transparent_22%,transparent_45%,rgb(10_26_48/0.92)_100%)]" />

      <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2 text-xs font-semibold text-white">
        <span className="rounded-full bg-black/35 px-2.5 py-1 backdrop-blur-sm">
          {trip.destination}
        </span>
        <span className="rounded-full bg-black/35 px-2.5 py-1 backdrop-blur-sm">
          {trip.nights}N
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-4">
        {/* One row of dates and a fixed two-line title box keep every card's text on the same lines. */}
        <div className="mb-2 flex gap-1.5 overflow-hidden whitespace-nowrap">
          {trip.dates.slice(0, 2).map((d) => (
            <span
              key={d.date}
              className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm"
            >
              <CalendarDays className="size-3" />
              {format(parseISO(d.date), "d MMM")}
            </span>
          ))}
          {trip.dates.length > 2 && (
            <span className="rounded-md bg-white/15 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm">
              +{trip.dates.length - 2} more
            </span>
          )}
        </div>
        <h3 className="flex min-h-[2lh] items-end font-heading text-lg leading-snug font-semibold text-white">
          <span className="line-clamp-2">{trip.title}</span>
        </h3>

        <div className="mt-3 flex items-end justify-between gap-3 rounded-2xl bg-white/12 p-3 ring-1 ring-white/15 backdrop-blur-md">
          <div>
            <p className="font-heading text-xl font-bold text-white">
              {formatPriceOrRequest(trip.price)}
            </p>
            <p className="text-xs text-white/75">
              {trip.price !== undefined ? "per person · " : ""}from {trip.departureCity}
            </p>
          </div>
          {next.seatsLeft !== undefined && (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                lowSeats ? "bg-brand-orange-ink text-white" : "bg-white text-navy"
              }`}
            >
              <Users className="size-3" />
              {next.seatsLeft} left
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
