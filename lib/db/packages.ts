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
  days: number;
  price: number;
  oldPrice: number | null;
  rating: number;
  reviewCount: number;
  seatsLeft: number | null;
  categories: string;
  badge: string | null;
  image: string;
  gallery: string;
  startDates: string;
  overview: string;
  itinerary: string;
  inclusions: string;
  exclusions: string;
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
    days: row.days,
    price: row.price,
    oldPrice: row.oldPrice ?? undefined,
    rating: row.rating,
    reviewCount: row.reviewCount,
    seatsLeft: row.seatsLeft ?? undefined,
    categories: JSON.parse(row.categories) as TripCategory[],
    badge: (row.badge ?? undefined) as TravelPackage["badge"],
    image: row.image,
    gallery: JSON.parse(row.gallery),
    startDates: JSON.parse(row.startDates),
    overview: row.overview,
    itinerary: JSON.parse(row.itinerary),
    inclusions: JSON.parse(row.inclusions),
    exclusions: JSON.parse(row.exclusions),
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
    where: { price: { lte: maxPrice }, NOT: { badge: "Best Seller" } },
  });
  return rows.map(toPackage);
}
