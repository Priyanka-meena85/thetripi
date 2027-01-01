"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { format, parseISO } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, ChevronLeft, ChevronRight, Users } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal, EASE_OUT_SOFT } from "@/components/shared/scroll-reveal";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";
import type { UpcomingDeparture } from "@/lib/data/trips";
import { formatPrice } from "@/lib/utils";

type TripCard = {
  slug: string;
  title: string;
  destination: string;
  image: string;
  nights: number;
  price: number;
  departureCity: string;
  dates: { date: string; seatsLeft: number }[];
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

      {/* Rail: aligned to the container on the left, bleeding off the right edge so the next card peeks. */}
      <div
        ref={rail}
        className="mt-8 flex snap-x snap-mandatory scroll-pl-[max(1rem,calc((100%_-_80rem)/2_+_2rem))] gap-4 overflow-x-auto pr-4 pb-4 pl-[max(1rem,calc((100%_-_80rem)/2_+_2rem))] [scrollbar-width:none] sm:gap-5"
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
              className="w-[78vw] max-w-[320px] shrink-0 snap-start sm:w-[300px]"
            >
              <TripPhotoCard trip={trip} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}

function RailButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="hidden size-11 items-center justify-center rounded-full border border-border bg-white text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:outline-none sm:flex"
    >
      {children}
    </button>
  );
}

function TripPhotoCard({ trip }: { trip: TripCard }) {
  const next = trip.dates[0]!;
  const lowSeats = next.seatsLeft <= 4;
  return (
    <Link
      href={`/packages/${trip.slug}`}
      className="group relative block aspect-[4/5.4] overflow-hidden rounded-3xl bg-navy shadow-lg shadow-navy/10 focus-visible:ring-4 focus-visible:ring-brand-blue focus-visible:outline-none"
    >
      <Image
        src={trip.image}
        alt={`${trip.title}, ${trip.destination}`}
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
          {trip.nights}N · {trip.nights + 1}D
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-4">
        <div className="mb-2 flex flex-wrap gap-1.5">
          {trip.dates.slice(0, 3).map((d) => (
            <span
              key={d.date}
              className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm"
            >
              <CalendarDays className="size-3" />
              {format(parseISO(d.date), "d MMM")}
            </span>
          ))}
          {trip.dates.length > 3 && (
            <span className="rounded-md bg-white/15 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm">
              +{trip.dates.length - 3} more
            </span>
          )}
        </div>
        <h3 className="font-heading text-lg leading-snug font-semibold text-white">
          {trip.title}
        </h3>

        <div className="mt-3 flex items-end justify-between gap-3 rounded-2xl bg-white/12 p-3 ring-1 ring-white/15 backdrop-blur-md">
          <div>
            <p className="font-heading text-xl font-bold text-white">
              {formatPrice(trip.price)}
            </p>
            <p className="text-xs text-white/75">
              per person · from {trip.departureCity}
            </p>
          </div>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
              lowSeats ? "bg-brand-orange-ink text-white" : "bg-white text-navy"
            }`}
          >
            <Users className="size-3" />
            {next.seatsLeft} left
          </span>
        </div>
      </div>
    </Link>
  );
}
