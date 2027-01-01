import { prisma } from "@/lib/db";

export async function getAllFaqs() {
  return prisma.faq.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
}
