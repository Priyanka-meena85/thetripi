import type { Metadata } from "next";
import { format, parseISO } from "date-fns";
import { TripCalendar } from "@/components/calendar/trip-calendar";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { DepartureCard } from "@/components/shared/departure-card";
import { buildDepartures, type UpcomingDeparture } from "@/lib/data/trips";
import { getAllPackages } from "@/lib/db/packages";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Upcoming Group Trips & Departure Calendar",
  description: "Browse every scheduled group departure on a calendar or as a list, and book your seat before it fills up.",
};

function groupByMonth(departures: UpcomingDeparture[]) {
  const map = new Map<string, UpcomingDeparture[]>();
  for (const dep of departures) {
    const key = format(parseISO(dep.date), "MMMM yyyy");
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(dep);
  }
  return map;
}

export default async function UpcomingTripsPage() {
  const packages = await getAllPackages();
  const departures = buildDepartures(packages);
  const monthMap = groupByMonth(departures);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <ScrollReveal>
        <SectionHeading
          eyebrow="Plan ahead"
          title="Upcoming Group Trips"
          as="h1"
          description="Pick a highlighted date on the calendar to see what's departing, or scroll the full list below."
          className="mb-8"
        />

        <TripCalendar departures={departures} />
      </ScrollReveal>

      <div className="mt-14 flex flex-col gap-10">
        {Array.from(monthMap.entries()).map(([month, deps], i) => (
          <ScrollReveal key={month} delay={Math.min(i, 3) * 0.08}>
            <h2 className="mb-4 font-heading text-xl font-bold text-navy">{month}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {deps.map((dep) => (
                <DepartureCard key={dep.id} departure={dep} />
              ))}
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
