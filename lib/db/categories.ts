import { prisma } from "@/lib/db";

export async function getAllCategories() {
  return prisma.category.findMany({ orderBy: { name: "asc" } });
}

export async function getCategoriesWithPostCounts() {
  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });
  const counts = await prisma.blog.groupBy({ by: ["category"], _count: { _all: true } });
  const countByName = Object.fromEntries(counts.map((c) => [c.category, c._count._all]));

  return categories.map((c) => ({ ...c, postCount: countByName[c.name] ?? 0 }));
}
