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
