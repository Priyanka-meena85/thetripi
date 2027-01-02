import { prisma } from "@/lib/db";
import type { TravelPackage, TripCategory } from "@/lib/data/packages";
import type { Region } from "@/lib/data/destinations";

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
};

function toPackage(row: PackageRow): TravelPackage {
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
    categories: JSON.parse(row.categories) as TripCategory[],
    badge: (row.badge ?? undefined) as TravelPackage["badge"],
    image: row.image ?? undefined,
    gallery: JSON.parse(row.gallery),
    startDates: JSON.parse(row.startDates),
    overview: row.overview ?? undefined,
    itinerary: JSON.parse(row.itinerary),
    inclusions: JSON.parse(row.inclusions),
    exclusions: JSON.parse(row.exclusions),
    stays: JSON.parse(row.stays),
    pricingTiers: JSON.parse(row.pricingTiers),
    addOns: JSON.parse(row.addOns),
    termsSlug: row.termsSlug ?? undefined,
  };
}

export async function getAllPackages(): Promise<TravelPackage[]> {
  const rows = await prisma.package.findMany({ orderBy: { createdAt: "asc" } });
  return rows.map(toPackage);
}

export async function getPackageBySlug(slug: string): Promise<TravelPackage | undefined> {
  const row = await prisma.package.findUnique({ where: { slug } });
  return row ? toPackage(row) : undefined;
}

export async function getPackagesByDestination(destinationSlug: string): Promise<TravelPackage[]> {
  const rows = await prisma.package.findMany({ where: { destinationSlug } });
  return rows.map(toPackage);
}

export async function getPackageCountsByDestination(): Promise<Record<string, number>> {
  const rows = await prisma.package.groupBy({ by: ["destinationSlug"], _count: { _all: true } });
  return Object.fromEntries(rows.map((r) => [r.destinationSlug, r._count._all]));
}

export async function getBestSellers(): Promise<TravelPackage[]> {
  const rows = await prisma.package.findMany({ where: { badge: "Best Seller" } });
  return rows.map(toPackage);
}

export async function getBudgetTrips(maxPrice = 25000): Promise<TravelPackage[]> {
  const rows = await prisma.package.findMany({
    // `NOT badge = x` drops rows whose badge is NULL in SQL, so spell the null case out.
    where: { price: { lte: maxPrice }, OR: [{ badge: null }, { badge: { not: "Best Seller" } }] },
  });
  return rows.map(toPackage);
}
