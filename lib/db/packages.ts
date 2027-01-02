import { prisma } from "@/lib/db";
import type { TravelPackage, TripCategory } from "@/lib/data/packages";

/** Reads a JSON list column; a damaged value shows as an empty list instead of breaking the page. */
function jsonArray(value: string, field: string, slug: string): never[] {
  try {
    const parsed: unknown = JSON.parse(value);
    if (Array.isArray(parsed)) return parsed as never[];
  } catch {
    // fall through
  }
  console.warn(`[packages] ${slug}.${field} is not a JSON list; showing it as empty`);
  return [];
}
import type { Region } from "@/lib/data/destinations";
import { parsePickupPoints, type DepartureInfo } from "@/lib/departures";

type DepartureRow = {
  startDate: string;
  status: string;
  reportingTime: string | null;
  pickupPoints: string;
  seatsLeft: number | null;
  priceOverride: number | null;
  publicNote: string | null;
};

/** Only published trips reach the website; drafts and archived trips stay in the admin. */
const PUBLISHED = { status: "PUBLISHED" } as const;

/** Departures in date order, with the fields the website may show (no captain or team notes). */
const WITH_DEPARTURES = {
  include: {
    departures: {
      orderBy: { startDate: "asc" as const },
      select: {
        startDate: true,
        status: true,
        reportingTime: true,
        pickupPoints: true,
        seatsLeft: true,
        priceOverride: true,
        publicNote: true,
      },
    },
  },
};

type PackageRow = {
  slug: string;
  title: string;
  destinationSlug: string;
  destinationName: string;
  mapQuery: string | null;
  region: string;
  departureCity: string;
  nights: number;
  days: number | null;
  price: number | null;
  oldPrice: number | null;
  rating: number | null;
  reviewCount: number;
  seatsLeft: number | null;
  categories: string;
  badge: string | null;
  image: string | null;
  gallery: string;
  startDates: string;
  overview: string | null;
  itinerary: string;
  inclusions: string;
  exclusions: string;
  stays: string;
  pricingTiers: string;
  addOns: string;
  termsSlug: string | null;
  travellerNotes?: string;
  departures?: DepartureRow[];
};

function toDepartureInfo(d: DepartureRow): DepartureInfo[] {
  if (d.status !== "OPEN" && d.status !== "SOLD_OUT") return [];
  return [
    {
      date: d.startDate,
      status: d.status,
      reportingTime: d.reportingTime ?? undefined,
      pickupPoints: parsePickupPoints(d.pickupPoints),
      seatsLeft: d.seatsLeft ?? undefined,
      price: d.priceOverride ?? undefined,
      note: d.publicNote ?? undefined,
    },
  ];
}

function toPackage(row: PackageRow): TravelPackage {
  // Once a trip has departures in the admin, they are the source of its dates.
  const departures = row.departures?.length ? row.departures.flatMap(toDepartureInfo) : undefined;
  return {
    slug: row.slug,
    title: row.title,
    destinationSlug: row.destinationSlug,
    destinationName: row.destinationName,
    mapQuery: row.mapQuery ?? undefined,
    region: row.region as Region,
    departureCity: row.departureCity,
    nights: row.nights,
    days: row.days ?? undefined,
    price: row.price ?? undefined,
    oldPrice: row.oldPrice ?? undefined,
    rating: row.rating ?? undefined,
    reviewCount: row.reviewCount,
    seatsLeft: row.seatsLeft ?? undefined,
    categories: jsonArray(row.categories, "categories", row.slug) as TripCategory[],
    badge: (row.badge ?? undefined) as TravelPackage["badge"],
    image: row.image ?? undefined,
    gallery: jsonArray(row.gallery, "gallery", row.slug),
    startDates: departures ? departures.map((d) => d.date) : jsonArray(row.startDates, "startDates", row.slug),
    overview: row.overview ?? undefined,
    itinerary: jsonArray(row.itinerary, "itinerary", row.slug),
    inclusions: jsonArray(row.inclusions, "inclusions", row.slug),
    exclusions: jsonArray(row.exclusions, "exclusions", row.slug),
    stays: jsonArray(row.stays, "stays", row.slug),
    pricingTiers: jsonArray(row.pricingTiers, "pricingTiers", row.slug),
    addOns: jsonArray(row.addOns, "addOns", row.slug),
    termsSlug: row.termsSlug ?? undefined,
    departures,
    travellerNotes: row.travellerNotes ? jsonArray(row.travellerNotes, "travellerNotes", row.slug) : [],
  };
}

export async function getAllPackages(): Promise<TravelPackage[]> {
  const rows = await prisma.package.findMany({ where: PUBLISHED, orderBy: { createdAt: "asc" }, ...WITH_DEPARTURES });
  return rows.map(toPackage);
}

export async function getPackageBySlug(slug: string): Promise<TravelPackage | undefined> {
  const row = await prisma.package.findFirst({ where: { slug, ...PUBLISHED }, ...WITH_DEPARTURES });
  return row ? toPackage(row) : undefined;
}

export async function getPackagesByDestination(destinationSlug: string): Promise<TravelPackage[]> {
  const rows = await prisma.package.findMany({ where: { destinationSlug, ...PUBLISHED }, ...WITH_DEPARTURES });
  return rows.map(toPackage);
}

export async function getPackageCountsByDestination(): Promise<Record<string, number>> {
  const rows = await prisma.package.groupBy({ by: ["destinationSlug"], where: PUBLISHED, _count: { _all: true } });
  return Object.fromEntries(rows.map((r) => [r.destinationSlug, r._count._all]));
}

export async function getBestSellers(): Promise<TravelPackage[]> {
  const rows = await prisma.package.findMany({ where: { badge: "Best Seller", ...PUBLISHED }, ...WITH_DEPARTURES });
  return rows.map(toPackage);
}

export async function getBudgetTrips(maxPrice = 25000): Promise<TravelPackage[]> {
  const rows = await prisma.package.findMany({
    // `NOT badge = x` drops rows whose badge is NULL in SQL, so spell the null case out.
    where: { price: { lte: maxPrice }, OR: [{ badge: null }, { badge: { not: "Best Seller" } }], ...PUBLISHED },
    ...WITH_DEPARTURES,
  });
  return rows.map(toPackage);
}
