import type { Region } from "./destinations";
import { destinations } from "./destinations";
import { packages, type TravelPackage, type TripCategory } from "./packages";
import { DEPARTURE_CITIES } from "../constants";

export type TravellingAs = "solo" | "couple" | "friends" | "family" | "corporate";
export type TripVibe = "adventure" | "relax" | "culture" | "party" | "honeymoon" | "wildlife";
export type TripDuration = "weekend" | "short" | "extended" | "long";
export type StayStyle = "budget" | "comfort" | "premium" | "luxury";

export type TripsyAnswers = {
  region: Region | null;
  destinationSlug: string | null;
  travellingAs: TravellingAs | null;
  vibe: TripVibe | null;
  duration: TripDuration | null;
  travelDate: string | null;
  departureCity: string | null;
  stay: StayStyle | null;
};

export const EMPTY_ANSWERS: TripsyAnswers = {
  region: null,
  destinationSlug: null,
  travellingAs: null,
  vibe: null,
  duration: null,
  travelDate: null,
  departureCity: null,
  stay: null,
};

export const TRAVELLING_AS_OPTIONS: { value: TravellingAs; label: string; description: string }[] = [
  { value: "solo", label: "Solo", description: "Just me" },
  { value: "couple", label: "Couple", description: "Me + partner" },
  { value: "friends", label: "Friends", description: "A group of friends" },
  { value: "family", label: "Family", description: "Parents & kids" },
  { value: "corporate", label: "Corporate group", description: "Offsite / team trip" },
];

export const VIBE_OPTIONS: { value: TripVibe; label: string; description: string; categories: TripCategory[] }[] = [
  { value: "adventure", label: "Adventure & Trekking", description: "Mountains, treks, rafting", categories: ["trek", "bike"] },
  { value: "relax", label: "Relax & Unwind", description: "Beaches, slow mornings", categories: ["weekend", "family"] },
  { value: "culture", label: "Culture & Heritage", description: "Temples, old towns, food", categories: ["religious", "group"] },
  { value: "party", label: "Nightlife & Friends", description: "Beach clubs, group energy", categories: ["weekend", "group"] },
  { value: "honeymoon", label: "Honeymoon & Romance", description: "Just the two of you", categories: ["honeymoon"] },
  { value: "wildlife", label: "Nature & Wildlife", description: "Forests, lakes, quiet trails", categories: ["trek", "group"] },
];

export const DURATION_OPTIONS: { value: TripDuration; label: string; description: string; minNights: number; maxNights: number }[] = [
  { value: "weekend", label: "Weekend", description: "2-3 days", minNights: 1, maxNights: 3 },
  { value: "short", label: "Short trip", description: "4-6 days", minNights: 4, maxNights: 6 },
  { value: "extended", label: "Extended", description: "7-10 days", minNights: 7, maxNights: 10 },
  { value: "long", label: "Long haul", description: "10+ days", minNights: 11, maxNights: 99 },
];

export const STAY_OPTIONS: { value: StayStyle; label: string; description: string; minPrice: number; maxPrice: number }[] = [
  { value: "budget", label: "Budget stays", description: "Simple, clean, affordable", minPrice: 0, maxPrice: 12000 },
  { value: "comfort", label: "Comfort (3-star)", description: "Good value, well located", minPrice: 12000, maxPrice: 25000 },
  { value: "premium", label: "Premium (4-5 star)", description: "A little extra comfort", minPrice: 25000, maxPrice: 45000 },
  { value: "luxury", label: "Luxury", description: "The best stays available", minPrice: 45000, maxPrice: Infinity },
];

export function destinationsForRegion(region: Region | null) {
  if (!region) return destinations;
  return destinations.filter((d) => d.region === region);
}

export function matchPackages(answers: TripsyAnswers, limit = 3): TravelPackage[] {
  const vibeCategories = answers.vibe ? VIBE_OPTIONS.find((v) => v.value === answers.vibe)?.categories ?? [] : [];
  const duration = answers.duration ? DURATION_OPTIONS.find((d) => d.value === answers.duration) : undefined;
  const stay = answers.stay ? STAY_OPTIONS.find((s) => s.value === answers.stay) : undefined;

  const scored = packages.map((pkg) => {
    let score = 0;
    if (answers.destinationSlug && pkg.destinationSlug === answers.destinationSlug) score += 4;
    else if (answers.region && pkg.region === answers.region) score += 2;

    if (vibeCategories.length && pkg.categories.some((c) => vibeCategories.includes(c))) score += 2;

    if (duration && pkg.nights >= duration.minNights && pkg.nights <= duration.maxNights) score += 2;

    if (answers.departureCity && pkg.departureCity === answers.departureCity) score += 1;

    if (stay && pkg.price !== undefined && pkg.price >= stay.minPrice && pkg.price <= stay.maxPrice) score += 1;

    if (answers.travellingAs === "couple" && pkg.categories.includes("honeymoon")) score += 1;
    if (answers.travellingAs === "family" && pkg.categories.includes("family")) score += 1;
    if (answers.travellingAs === "corporate" && pkg.categories.includes("corporate")) score += 1;

    return { pkg, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.pkg);
}

export const TRIPSY_DEPARTURE_CITIES = DEPARTURE_CITIES;
