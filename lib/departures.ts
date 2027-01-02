/** Fixed departures of a trip, as the admin sets them up (Departure table). */

export const DEPARTURE_STATUSES = ["OPEN", "SOLD_OUT", "CANCELLED"] as const;
export type DepartureStatus = (typeof DEPARTURE_STATUSES)[number];

export const DEPARTURE_STATUS_META: Record<DepartureStatus, { label: string; badgeClass: string }> = {
  OPEN: { label: "Open", badgeClass: "bg-emerald-100 text-emerald-700" },
  SOLD_OUT: { label: "Sold out", badgeClass: "bg-amber-100 text-amber-700" },
  CANCELLED: { label: "Cancelled", badgeClass: "bg-rose-100 text-rose-700" },
};

export const TRIP_STATUSES = ["DRAFT", "PUBLISHED", "ARCHIVED"] as const;
export type TripStatus = (typeof TRIP_STATUSES)[number];

export const TRIP_STATUS_META: Record<TripStatus, { label: string; hint: string; badgeClass: string }> = {
  DRAFT: { label: "Draft", hint: "Only visible here in the admin", badgeClass: "bg-slate-100 text-slate-700" },
  PUBLISHED: { label: "Published", hint: "Live on the website", badgeClass: "bg-emerald-100 text-emerald-700" },
  ARCHIVED: { label: "Archived", hint: "Hidden from the website, kept for records", badgeClass: "bg-amber-100 text-amber-700" },
};

export type PickupPoint = { place: string; time: string };

/** What the website shows for one departure. Cancelled departures are never included. */
export type DepartureInfo = {
  date: string; // yyyy-mm-dd
  status: "OPEN" | "SOLD_OUT";
  reportingTime?: string;
  pickupPoints: PickupPoint[];
  seatsLeft?: number;
  /** Per-person price for this date when it differs from the trip's price. */
  price?: number;
  note?: string;
};

/** Reads the pickupPoints JSON column; anything malformed reads as no pickup points. */
export function parsePickupPoints(json: string): PickupPoint[] {
  try {
    const value: unknown = JSON.parse(json);
    if (!Array.isArray(value)) return [];
    return value.flatMap((p) =>
      p && typeof p === "object" && typeof p.place === "string" && p.place.trim()
        ? [{ place: p.place.trim(), time: typeof p.time === "string" ? p.time.trim() : "" }]
        : [],
    );
  } catch {
    return [];
  }
}

/** "Majnu ka Tilla | 7:00 PM" lines → pickup points (time optional). */
export function pickupPointsFromLines(text: string): PickupPoint[] {
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => {
      const i = line.lastIndexOf("|");
      return i > 0 ? { place: line.slice(0, i).trim(), time: line.slice(i + 1).trim() } : { place: line, time: "" };
    })
    .filter((p) => p.place);
}

export function pickupPointsToLines(points: PickupPoint[]) {
  return points.map((p) => (p.time ? `${p.place} | ${p.time}` : p.place)).join("\n");
}
