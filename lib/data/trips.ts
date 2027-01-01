import { addDays, format, parseISO } from "date-fns";
import { packages } from "./packages";

export type UpcomingDeparture = {
  id: string;
  date: string; // ISO yyyy-mm-dd
  returnDate: string; // ISO yyyy-mm-dd, computed from date + nights
  packageSlug: string;
  title: string;
  destination: string;
  departureCity: string;
  price: number;
  nights: number;
  seatsLeft: number;
  image: string;
};

function buildDepartures(): UpcomingDeparture[] {
  const departures: UpcomingDeparture[] = [];
  for (const pkg of packages) {
    pkg.startDates.forEach((date, i) => {
      departures.push({
        id: `${pkg.slug}-${date}`,
        date,
        returnDate: format(addDays(parseISO(date), pkg.nights), "yyyy-MM-dd"),
        packageSlug: pkg.slug,
        title: pkg.title,
        destination: pkg.destinationName,
        departureCity: pkg.departureCity,
        price: pkg.price,
        nights: pkg.nights,
        seatsLeft: Math.max(2, (pkg.seatsLeft ?? 8) - i * 2),
        image: pkg.image,
      });
    });
  }
  return departures.sort((a, b) => a.date.localeCompare(b.date));
}

export const upcomingDepartures = buildDepartures();

export function getDeparturesOnDate(isoDate: string) {
  return upcomingDepartures.filter((d) => d.date === isoDate);
}

export function getNextDeparture(fromIso: string) {
  return upcomingDepartures.find((d) => d.date >= fromIso);
}
