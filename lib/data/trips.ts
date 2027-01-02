import { addDays, format, parseISO } from "date-fns";
import type { TravelPackage } from "./packages";

export type UpcomingDeparture = {
  id: string;
  date: string; // ISO yyyy-mm-dd
  returnDate: string; // ISO yyyy-mm-dd, computed from date + nights
  packageSlug: string;
  title: string;
  destination: string;
  departureCity: string;
  price?: number;
  nights: number;
  /** Only when the client has given a real seat count. */
  seatsLeft?: number;
  image?: string;
  soldOut?: boolean;
  reportingTime?: string;
  note?: string;
};

export function buildDepartures(packages: TravelPackage[]): UpcomingDeparture[] {
  const departures: UpcomingDeparture[] = [];
  for (const pkg of packages) {
    // Admin-managed departures when the trip has them, otherwise the plain date list.
    const list = pkg.departures ?? pkg.startDates.map((date) => ({ date, status: "OPEN" as const }));
    list.forEach((dep) => {
      const date = dep.date;
      const info = "pickupPoints" in dep ? dep : undefined;
      departures.push({
        id: `${pkg.slug}-${date}`,
        date,
        // Nights include the overnight journeys, so a trip ends `nights` days after it leaves,
        // or on its last day if the client counts more days than nights.
        returnDate: format(addDays(parseISO(date), Math.max(pkg.nights, (pkg.days ?? 1) - 1)), "yyyy-MM-dd"),
        packageSlug: pkg.slug,
        title: pkg.title,
        destination: pkg.destinationName,
        departureCity: pkg.departureCity,
        price: info?.price ?? pkg.price,
        nights: pkg.nights,
        seatsLeft: info ? info.seatsLeft : pkg.seatsLeft,
        image: pkg.image,
        soldOut: dep.status === "SOLD_OUT" || undefined,
        reportingTime: info?.reportingTime,
        note: info?.note,
      });
    });
  }
  return departures.sort((a, b) => a.date.localeCompare(b.date));
}

export function getDeparturesOnDate(departures: UpcomingDeparture[], isoDate: string) {
  return departures.filter((d) => d.date === isoDate);
}

export function getNextDeparture(departures: UpcomingDeparture[], fromIso: string) {
  return departures.find((d) => d.date >= fromIso);
}
