import { prisma } from "@/lib/db";

export async function getSettings() {
  return prisma.settings.findUnique({ where: { id: 1 } });
}
