"use client";

import Link from "next/link";
import { format, parseISO } from "date-fns";
import { CalendarDays } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { SectionHeading } from "@/components/shared/section-heading";
import { DepartureCard } from "@/components/shared/departure-card";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import type { UpcomingDeparture } from "@/lib/data/trips";

function groupByMonth(departures: UpcomingDeparture[]) {
  const map = new Map<string, UpcomingDeparture[]>();
  for (const dep of departures) {
    const key = format(parseISO(dep.date), "MMMM yyyy");
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(dep);
  }
  return map;
}

export function UpcomingTripsSection({ departures }: { departures: UpcomingDeparture[] }) {
  const monthMap = groupByMonth(departures);
  const months = Array.from(monthMap.keys());

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <ScrollReveal>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Departure calendar"
            title="Upcoming Group Trips"
            description="Pick a month and grab a seat before it fills up."
          />
          <Link
            href="/upcoming-trips"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-brand-orange"
          >
            <CalendarDays className="size-4" />
            View full calendar
          </Link>
        </div>

        <Tabs defaultValue={months[0]}>
          <TabsList variant="line" className="mb-6 flex-wrap">
            {months.map((month) => (
              <TabsTrigger key={month} value={month}>
                {month}
              </TabsTrigger>
            ))}
          </TabsList>
          {months.map((month) => {
            const deps = monthMap.get(month) ?? [];
            return (
              <TabsContent key={month} value={month}>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {deps.map((dep) => (
                    <DepartureCard key={dep.id} departure={dep} />
                  ))}
                </div>
              </TabsContent>
            );
          })}
        </Tabs>
      </ScrollReveal>
    </section>
  );
}
