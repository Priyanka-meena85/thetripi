import { prisma } from "@/lib/db";

export async function getPublishedReviews() {
  return prisma.review.findMany({
    where: { isPublished: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getAllReviews() {
  return prisma.review.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function getReviewById(id: string) {
  return prisma.review.findUnique({ where: { id } });
}

/** Average of the real, published reviews; null until there is at least one. */
export function averageRating(reviews: { rating: number }[]) {
  if (reviews.length === 0) return null;
  return Math.round((reviews.reduce((n, r) => n + r.rating, 0) / reviews.length) * 10) / 10;
}
