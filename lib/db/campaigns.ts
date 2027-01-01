import { prisma } from "@/lib/db";
import { paginationArgs, pageCount, type PageResult } from "@/lib/pagination";

export async function getAllCampaigns() {
  return prisma.campaign.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { leads: true } } },
  });
}

export async function getCampaignsPage(page: number): Promise<PageResult<Awaited<ReturnType<typeof getAllCampaigns>>[number]>> {
  const [items, total] = await Promise.all([
    prisma.campaign.findMany({
      orderBy: { createdAt: "desc" },
      include: { _count: { select: { leads: true } } },
      ...paginationArgs(page),
    }),
    prisma.campaign.count(),
  ]);
  return { items, total, page, pageSize: paginationArgs(page).take, pageCount: pageCount(total) };
}

export async function getCampaignById(id: string) {
  return prisma.campaign.findUnique({
    where: { id },
    include: { leads: { orderBy: { createdAt: "desc" } } },
  });
}
