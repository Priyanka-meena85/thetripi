import type { DepartureInfo } from "@/lib/departures";
import type { Region } from "./destinations";

export type TripCategory =
  | "weekend"
  | "group"
  | "honeymoon"
  | "family"
  | "trek"
  | "bike"
  | "corporate"
  | "religious";

export const CATEGORY_LABELS: Record<TripCategory, string> = {
  weekend: "Weekend",
  group: "Group",
  honeymoon: "Honeymoon",
  family: "Family",
  trek: "Adventure",
  bike: "Bike",
  corporate: "Corporate",
  religious: "Religious",
};

export type ItineraryDay = { day: number; title: string; description: string };

export type Stay = { place: string; nights: number };
export type PriceLine = { label: string; price: number };

/**
 * A trip as the client describes it. Anything the client has not sent yet is optional and the
 * site shows "coming soon" / "Price on request" instead of a made-up value.
 */
export type TravelPackage = {
  slug: string;
  title: string;
  destinationSlug: string;
  destinationName: string;
  /** More specific place name for the map embed on the package detail page — falls back to destinationName. */
  mapQuery?: string;
  region: Region;
  /** Primary city this departure is organised from (shown on cards and used as a search filter). */
  departureCity: string;
  /** Nights as the client counts them (their "day to day plan"; includes overnight journeys). Falls back to the sum of `stays`. */
  nights: number;
  /** Days as the client counts them; undefined until they say. */
  days?: number;
  /** Lowest per-person price (e.g. four-sharing). Undefined = price on request. */
  price?: number;
  oldPrice?: number;
  /** Only ever set from real, verified reviews. */
  rating?: number;
  reviewCount: number;
  seatsLeft?: number;
  categories: TripCategory[];
  badge?: "Best Seller" | "Early Bird" | "New" | "Limited Seats";
  image?: string;
  gallery: string[];
  startDates: string[];
  overview?: string;
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  stays: Stay[];
  /** Per-person price by room sharing, as the client lists it. */
  pricingTiers: PriceLine[];
  /** Optional per-person upgrades. */
  addOns: PriceLine[];
  /** Which terms set applies (see lib/data/terms.ts). */
  termsSlug?: string;
  /** Departures set up in the admin (open and sold out). Empty/undefined = only `startDates`. */
  departures?: DepartureInfo[];
  /** "Good to know" notes for travellers, shown on the trip page. */
  travellerNotes?: string[];
};

// Lines every client inclusion/exclusion sheet shares, kept in the client's own wording.
const TRANSFER = ["All transfers from Delhi by AC Traveller", "AC doesn’t work on hills"];
const COMMON_INCLUSIONS_TAIL = [
  "Toll, Parking, Transport Taxes, Fuel charges, driver allowance.",
  "Travel Manager with Access of THE TRIPI TRAVELS.",
];
const COMMON_EXCLUSIONS = [
  "Personal Expenses",
  "5% GST on total billing",
  "Any cost arising due to natural calamities like landslides, road blocks etc. to be borne by the client directly on the spot",
  "Heater Charges, Tips, Pony Rides, Entry fee, snow suit rents, adventure activities",
  "4*4 vehicle requires due to heavy snow fall or rainfall",
  "Local autos in case of heavy traffic",
];

type TripInput = Omit<TravelPackage, "nights" | "reviewCount" | "gallery" | "startDates" | "itinerary" | "pricingTiers" | "addOns"> &
  Partial<Pick<TravelPackage, "nights" | "pricingTiers" | "addOns">>;

function trip(t: TripInput): TravelPackage {
  const tiers = t.pricingTiers ?? [];
  return {
    ...t,
    nights: t.nights ?? t.stays.reduce((n, s) => n + s.nights, 0),
    price: t.price ?? (tiers.length ? Math.min(...tiers.map((x) => x.price)) : undefined),
    reviewCount: 0,
    gallery: [],
    startDates: [],
    itinerary: [],
    pricingTiers: tiers,
    addOns: t.addOns ?? [],
  };
}

const HIMACHAL = { destinationSlug: "himachal-pradesh", destinationName: "Himachal Pradesh", region: "india" as const, departureCity: "Delhi", termsSlug: "himachal" };
const UTTARAKHAND = { destinationSlug: "uttarakhand", destinationName: "Uttarakhand", region: "india" as const, departureCity: "Delhi" };

/**
 * The client's trips, from their inclusion & exclusion sheets (2 Jan 2027). Days & nights come
 * from their "DAY TO DAY PLAN FOR TRIPS" sheet; YOLO in Himachal isn't in it yet.
 */
export const packages: TravelPackage[] = [
  trip({
    ...HIMACHAL,
    slug: "full-on-himachal",
    days: 7,
    nights: 8,
    title: "Full on Himachal",
    mapQuery: "Manali, Himachal Pradesh",
    categories: ["group"],
    stays: [{ place: "Manali", nights: 3 }, { place: "Shimla", nights: 1 }, { place: "Kangra", nights: 2 }],
    inclusions: [
      ...TRANSFER,
      "3 Nights stay at Manali",
      "1 Night stay at Shimla",
      "2 Night stay at Kangra",
      "Sightseeing, Bonfire, Music Party",
      "6 Breakfast, 1 Lunch & 5 Dinner & 1 Dinner at Golden Temple (At Langar which are at no cost)",
      "Toll, Parking, Transport Taxes, Fuel charges, driver allowance.",
      "Travel Manager with Access of THE TRIPI TRAVELS.",
      "Beautiful Sightseeing aur Dher Saari Masti",
    ],
    exclusions: [...COMMON_EXCLUSIONS.slice(0, 2), "Rohtang Pass Charges are Extra", ...COMMON_EXCLUSIONS.slice(2), "Anything not mentioned in Inclusions"],
    pricingTiers: [
      { label: "Four Sharing", price: 12999 },
      { label: "Triple Sharing", price: 13699 },
      { label: "Double Sharing", price: 15299 },
      { label: "Single Occupancy", price: 20699 },
    ],
    addOns: [
      { label: "River Rafting", price: 600 },
      { label: "Honeymoon Inclusion", price: 750 },
      { label: "Vehicle Upgradation: Urbania (2 by 1) / Luxury Bus", price: 2000 },
      { label: "Special Category Hotel", price: 3000 },
    ],
  }),
  trip({
    ...HIMACHAL,
    slug: "chalo-pahadon-mein",
    days: 5,
    nights: 6,
    title: "Chalo Pahadon Mein",
    mapQuery: "Kasol, Himachal Pradesh",
    categories: ["group"],
    stays: [{ place: "Manali", nights: 2 }, { place: "Kasol", nights: 1 }, { place: "Jibhi", nights: 1 }],
    inclusions: [
      ...TRANSFER,
      "2 Nights stay at Manali, 1 Night stay at Kasol and 1 Night stay at Jibhi.",
      "Sightseeing, Bonfire, Music Party",
      "5 Breakfast, 4 Dinner & 1 Lunch at Manikaran Sahib Gurudwara (At Langar)",
      ...COMMON_INCLUSIONS_TAIL,
      "Beautiful Sightseeing aur Dher Saari Masti",
    ],
    exclusions: [...COMMON_EXCLUSIONS, "Anything not mentioned in Inclusions"],
  }),
  trip({
    ...HIMACHAL,
    slug: "yolo-in-himachal",
    title: "YOLO in Himachal",
    mapQuery: "Shimla, Himachal Pradesh",
    categories: ["group"],
    stays: [{ place: "Shimla", nights: 1 }, { place: "Manali", nights: 2 }],
    inclusions: [
      ...TRANSFER,
      "1 Night stay at Shimla, 2 Nights Stay at Manali.",
      "Sightseeing, Bonfire, Music Party",
      "4 Breakfast, 1 Lunch, 3 Dinner & 1 Dinner at Manikaran Sahib Gurudwara (At Langar)",
      ...COMMON_INCLUSIONS_TAIL,
      "Beautiful Sightseeing aur Dher Saari Masti",
    ],
    exclusions: [...COMMON_EXCLUSIONS, "Anything not mentioned in Inclusions"],
  }),
  trip({
    ...HIMACHAL,
    slug: "dil-se-manali",
    days: 3,
    nights: 4,
    title: "Dil Se Manali",
    mapQuery: "Manali, Himachal Pradesh",
    categories: ["group"],
    stays: [{ place: "Manali", nights: 3 }],
    inclusions: [
      ...TRANSFER,
      "3 Nights stay at Manali",
      "Sightseeing, Bonfire, Music Party",
      "3 Breakfast, 2 Dinner & 1 Dinner at Manikaran Sahib Gurudwara (At Langar)",
      ...COMMON_INCLUSIONS_TAIL,
      "Beautiful Sightseeing aur Dher Saari Masti",
    ],
    exclusions: [...COMMON_EXCLUSIONS, "Anything not mentioned in Inclusions"],
  }),
  trip({
    ...HIMACHAL,
    slug: "weekend-at-manali",
    days: 3,
    nights: 3,
    title: "Weekend at Manali",
    mapQuery: "Manali, Himachal Pradesh",
    categories: ["weekend", "group"],
    stays: [{ place: "Manali", nights: 2 }],
    inclusions: [
      ...TRANSFER,
      "2 Nights stay at Manali",
      "Sightseeing, Bonfire, Music Party",
      "3 Breakfast & 3 Dinner.",
      ...COMMON_INCLUSIONS_TAIL,
      "Beautiful Sightseeing aur Dher Saari Masti wali Memories.",
    ],
    exclusions: [...COMMON_EXCLUSIONS, "Anything not mentioned in Inclusions"],
  }),
  trip({
    ...UTTARAKHAND,
    slug: "kedarnath-tungnath-chopta",
    days: 5,
    nights: 5,
    title: "Kedarnath & Tungnath Chopta",
    mapQuery: "Chopta, Uttarakhand",
    categories: ["religious", "group"],
    stays: [{ place: "Haridwar", nights: 1 }, { place: "Guptkashi", nights: 1 }, { place: "Chopta", nights: 1 }],
    inclusions: [
      ...TRANSFER,
      "1 Night stay at Haridwar, 1 Night Stay at Guptkashi, 1 Night Stay at Chopta",
      "Sightseeing, Bonfire, Music Party, Aarti’s.",
      "3 Breakfast, 3 Dinner.",
      ...COMMON_INCLUSIONS_TAIL,
      "Beautiful Sightseeing aur Man ki Shanti.",
    ],
    exclusions: [...COMMON_EXCLUSIONS, "Dinner & Stay at Kedarnath.", "Any type of VIP Darshan.", "Anything not mentioned in Inclusions."],
  }),
  trip({
    ...UTTARAKHAND,
    slug: "the-uttarakhand-tour",
    days: 7,
    nights: 6,
    title: "The Uttarakhand Tour",
    mapQuery: "Nainital, Uttarakhand",
    categories: ["group"],
    stays: [{ place: "Haridwar", nights: 3 }, { place: "Mussoorie", nights: 1 }, { place: "Nainital", nights: 1 }, { place: "Jim Corbett", nights: 1 }],
    inclusions: [
      ...TRANSFER,
      "3 Nights stay at Haridwar, 1 Night Stay at Mussoorie, 1 Night Stay at Nainital & 1 Night Stay at Jim Corbett.",
      "Sightseeing, Bonfire, Music Party, Ganga Aarti & Jungle Safari.",
      "6 Breakfast & 6 Dinner.",
      ...COMMON_INCLUSIONS_TAIL,
      "Beautiful Sightseeing aur Dher Saari Masti",
    ],
    exclusions: [...COMMON_EXCLUSIONS, "Anything not mentioned in Inclusions"],
  }),
  trip({
    ...UTTARAKHAND,
    slug: "auli-weekend",
    title: "Auli Weekend",
    mapQuery: "Auli, Uttarakhand",
    categories: ["weekend", "group"],
    days: 3,
    nights: 4,
    // The sheet doesn't say where the 2 hotel nights are, so no stays are listed yet.
    stays: [],
    inclusions: [
      "Transportation: Delhi to Delhi transportation by Tempo Traveler / SUV",
      "Accommodation: 2 Nights Accommodation in Hotel.",
      "Sightseeing as per the Itinerary",
      "2 breakfast & 2 dinner",
      "The trip Captain will be present at all times during the tour.",
      "First Aid Kits",
      "All required Permits",
      "Driver Allowance",
      "Toll Taxes and other state taxes",
      "Parking Charges",
    ],
    exclusions: [
      "5% GST.",
      "Expenses for adventure activities, cable car, private cabs in Auli.",
      "Early check-in at the hotel.",
      "Any additional expenses such as of personal nature.",
      "Additional accommodation/food costs incurred due to any delay travel.",
      "Any lunch and other meals not mentioned in Package Inclusions.",
      "Any Airfare/Rail fare other than what is mentioned in “Inclusions” or any type of transportation from which is outside the itinerary.",
      "Parking and monument entry fees during sightseeing.",
      "Additional Costs due to Flight Cancellations, Landslides, Roadblocks, and other natural calamities.",
      "Any other services not specified above in inclusions.",
    ],
  }),
];

const priced = packages.map((p) => p.price).filter((n): n is number => n != null);

/** Hero / About figures, all counted from the trips above — nothing typed in by hand. */
export const TRIP_STATS = [
  { label: "group trips", value: String(packages.length) },
  { label: "states", value: String(new Set(packages.map((p) => p.destinationSlug)).size) },
  ...(priced.length ? [{ label: "trips from", value: `₹${Math.min(...priced).toLocaleString("en-IN")}` }] : []),
  { label: "departures from", value: "Delhi" },
];

