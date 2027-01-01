import { prisma } from "@/lib/db";

export async function logActivity({
  userId,
  action,
  detail,
}: {
  userId?: string | null;
  action: string;
  detail: string;
}) {
  await prisma.activityLog.create({ data: { userId: userId ?? null, action, detail } });
}

export async function getRecentActivity(limit = 10) {
  return prisma.activityLog.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
    include: { user: { select: { name: true } } },
  });
}
