"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { differenceInCalendarDays, format, parseISO } from "date-fns";
import { ArrowRight } from "lucide-react";
import { getNextDeparture, type UpcomingDeparture } from "@/lib/data/trips";

const noopSubscribe = () => () => {};

/** "Next group leaves in 8 days": computed in the visitor's browser so it is never stale. */
export function NextDepartureLine({ departures }: { departures: UpcomingDeparture[] }) {
  // Today's date only exists in the browser; the server renders a placeholder of the same height.
  const today = useSyncExternalStore(
    noopSubscribe,
    () => format(new Date(), "yyyy-MM-dd"),
    () => null,
  );
  const next = today ? getNextDeparture(departures, today) : undefined;
  if (!today || !next) return <div className="h-7" />;
  const days = differenceInCalendarDays(parseISO(next.date), parseISO(today));
  const when = days === 0 ? "today" : days === 1 ? "tomorrow" : `in ${days} days`;
  return (
    <Link
      href={`/packages/${next.packageSlug}`}
      className="group inline-flex min-h-11 flex-wrap items-center gap-x-2 font-heading text-lg font-semibold text-white sm:text-2xl"
    >
      <span>
        The next group leaves <span className="text-brand-orange">{when}</span>
      </span>
      <span className="font-sans text-sm font-normal text-white/70 sm:text-base">
        {next.title} · {format(parseISO(next.date), "d MMM")} from {next.departureCity}
      </span>
      <ArrowRight className="size-4 text-white/70 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}
