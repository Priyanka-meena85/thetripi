import { prisma } from "@/lib/db";
import { leadCategoryWhere, type LeadCategory, type LeadStatus } from "@/lib/leads";
import { paginationArgs, pageCount, type PageResult } from "@/lib/pagination";

export { LEAD_STATUSES } from "@/lib/leads";
export type { LeadStatus } from "@/lib/leads";

function leadsWhere(filter?: { status?: LeadStatus; assignedToId?: string; category?: LeadCategory }) {
  return {
    ...(filter?.status ? { status: filter.status } : {}),
    ...(filter?.assignedToId ? { assignedToId: filter.assignedToId } : {}),
    ...(filter?.category ? leadCategoryWhere(filter.category) : {}),
  };
}

export async function getAllLeads(filter?: { status?: LeadStatus; assignedToId?: string }) {
  return prisma.lead.findMany({
    where: leadsWhere(filter),
    orderBy: { createdAt: "desc" },
    include: { assignedTo: { select: { id: true, name: true } } },
  });
}

export async function getLeadsPage(
  filter: { status?: LeadStatus; assignedToId?: string; category?: LeadCategory } | undefined,
  page: number
): Promise<PageResult<Awaited<ReturnType<typeof getAllLeads>>[number]>> {
  const where = leadsWhere(filter);
  const [items, total] = await Promise.all([
    prisma.lead.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: { assignedTo: { select: { id: true, name: true } } },
      ...paginationArgs(page),
    }),
    prisma.lead.count({ where }),
  ]);
  return { items, total, page, pageSize: paginationArgs(page).take, pageCount: pageCount(total) };
}

export async function getLeadById(id: string) {
  return prisma.lead.findUnique({
    where: { id },
    include: {
      assignedTo: { select: { id: true, name: true } },
      notes: { orderBy: { createdAt: "desc" }, include: { author: { select: { name: true } } } },
    },
  });
}

export async function getLeadStats() {
  const [total, newCount, contacted, converted, lost] = await Promise.all([
    prisma.lead.count(),
    prisma.lead.count({ where: { status: "NEW" } }),
    prisma.lead.count({ where: { status: "CONTACTED" } }),
    prisma.lead.count({ where: { status: "CONVERTED" } }),
    prisma.lead.count({ where: { status: "LOST" } }),
  ]);

  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const newThisWeek = await prisma.lead.count({ where: { createdAt: { gte: weekAgo } } });

  const decided = converted + lost;
  const conversionRate = decided > 0 ? Math.round((converted / decided) * 100) : 0;

  return { total, newCount, contacted, converted, lost, newThisWeek, conversionRate };
}

function dateKey(d: Date) {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export async function getLeadsTrend(days = 30) {
  const since = new Date();
  since.setHours(0, 0, 0, 0);
  since.setDate(since.getDate() - (days - 1));

  const leads = await prisma.lead.findMany({
    where: { createdAt: { gte: since } },
    select: { createdAt: true },
  });

  const counts = new Map<string, number>();
  for (let i = 0; i < days; i++) {
    const d = new Date(since);
    d.setDate(d.getDate() + i);
    counts.set(dateKey(d), 0);
  }
  for (const lead of leads) {
    const key = dateKey(lead.createdAt);
    if (counts.has(key)) counts.set(key, (counts.get(key) ?? 0) + 1);
  }

  return Array.from(counts.entries()).map(([date, count]) => ({ date, count }));
}

export async function getTopPackagesByLeads(limit = 5) {
  const rows = await prisma.lead.groupBy({
    by: ["packageSlug"],
    where: { packageSlug: { not: null } },
    _count: { _all: true },
    orderBy: { _count: { packageSlug: "desc" } },
    take: limit,
  });

  return rows
    .filter((r) => r.packageSlug)
    .map((r) => ({ packageSlug: r.packageSlug as string, count: r._count._all }));
}
