import { prisma } from "@/lib/db";
import type { Region } from "@/lib/data/destinations";

export async function getAllDestinations() {
  return prisma.destination.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
}

export async function getDestinationBySlug(slug: string) {
  return prisma.destination.findUnique({ where: { slug } });
}

export async function getDestinationsByRegion(region: Region) {
  return prisma.destination.findMany({
    where: { region },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
}
