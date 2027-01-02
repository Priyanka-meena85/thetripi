"use client";

import { useMemo, useState } from "react";
import { TripImage } from "@/components/shared/trip-image";
import Link from "next/link";
import { format, parseISO } from "date-fns";
import { enIN } from "date-fns/locale";
import { CalendarDays, MapPin, Users } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import {
  getDeparturesOnDate,
  getNextDeparture,
  type UpcomingDeparture,
} from "@/lib/data/trips";
import { formatPriceOrRequest } from "@/lib/utils";

const TODAY_ISO = "2027-01-01";

export function TripCalendar({ departures }: { departures: UpcomingDeparture[] }) {
  const departureDates = useMemo(
    () => departures.map((d) => parseISO(d.date)),
    [departures]
  );
  const nextDeparture = useMemo(() => getNextDeparture(departures, TODAY_ISO), [departures]);
  const [selected, setSelected] = useState<Date | undefined>(
    nextDeparture ? parseISO(nextDeparture.date) : undefined
  );
  const [month, setMonth] = useState<Date>(
    nextDeparture ? parseISO(nextDeparture.date) : parseISO(TODAY_ISO)
  );

  const selectedIso = selected ? format(selected, "yyyy-MM-dd") : undefined;
  const tripsOnDay = selectedIso ? getDeparturesOnDate(departures, selectedIso) : [];

  return (
    <div className="grid gap-6 rounded-2xl bg-white p-4 ring-1 ring-foreground/10 sm:p-6 lg:grid-cols-[auto_1fr]">
      <div className="flex flex-col items-start gap-3">
        <Calendar
          mode="single"
          locale={enIN}
          selected={selected}
          onSelect={setSelected}
          month={month}
          onMonthChange={setMonth}
          modifiers={{ departure: departureDates }}
          modifiersClassNames={{
            departure:
              "relative font-semibold text-navy after:absolute after:bottom-1 after:left-1/2 after:size-1.5 after:-translate-x-1/2 after:rounded-full after:bg-brand-blue-dark data-[selected-single=true]:after:bg-white",
          }}
          className="rounded-xl border border-border bg-background"
        />
        <div className="flex items-center gap-2 px-1 text-xs text-muted-foreground">
          <span className="inline-block size-1.5 rounded-full bg-brand-blue-dark" />
          Scheduled departure
        </div>
        {nextDeparture && (
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5"
            onClick={() => {
              const d = parseISO(nextDeparture.date);
              setMonth(d);
              setSelected(d);
            }}
          >
            <CalendarDays className="size-3.5" />
            Jump to next departure
          </Button>
        )}
      </div>

      <div>
        <h3 className="font-heading text-base font-semibold text-navy">
          {selected ? format(selected, "EEEE, d MMMM yyyy") : "Pick a highlighted date"}
        </h3>
        {tripsOnDay.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">
            No scheduled departures on this date. Try a highlighted date on the calendar.
          </p>
        ) : (
          <div className="mt-3 flex flex-col gap-3">
            {tripsOnDay.map((trip) => (
              <Link
                key={trip.id}
                href={`/packages/${trip.packageSlug}`}
                className="group flex items-center gap-3 rounded-xl border border-border p-3 transition-colors hover:border-brand-blue hover:bg-muted/60"
              >
                <div className="relative size-16 shrink-0 overflow-hidden rounded-lg">
                  <TripImage src={trip.image} alt={trip.title} fallbackSlug={trip.packageSlug} fill className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-heading text-sm font-semibold text-navy">
                    {trip.title}
                  </p>
                  <p className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="size-3" />
                    {trip.destination} · {trip.nights}N
                  </p>
                  <p className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-navy">{formatPriceOrRequest(trip.price)}</span>
                    {trip.seatsLeft !== undefined && (
                      <span className="inline-flex items-center gap-1 text-muted-foreground">
                        <Users className="size-3" />
                        {trip.seatsLeft} left
                      </span>
                    )}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
