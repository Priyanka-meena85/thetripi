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
};

export function buildDepartures(packages: TravelPackage[]): UpcomingDeparture[] {
  const departures: UpcomingDeparture[] = [];
  for (const pkg of packages) {
    pkg.startDates.forEach((date) => {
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
        price: pkg.price,
        nights: pkg.nights,
        seatsLeft: pkg.seatsLeft,
        image: pkg.image,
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
