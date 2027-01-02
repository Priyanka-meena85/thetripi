import { prisma } from "@/lib/db";
import { leadCategoryWhere, type LeadCategory, type LeadStatus } from "@/lib/leads";
import { paginationArgs, pageCount, type PageResult } from "@/lib/pagination";

export { LEAD_STATUSES } from "@/lib/leads";
export type { LeadStatus } from "@/lib/leads";

type LeadFilter = { status?: LeadStatus; assignedToId?: string; category?: LeadCategory; search?: string };

/**
 * Phones are stored as typed ("+91 98765 43210"), so match on digits alone: "9876543210" and
 * "98765 43210" both find it. Done in SQL because Prisma can't strip characters in a filter.
 */
async function leadIdsByPhoneDigits(search?: string): Promise<string[]> {
  const digits = search?.replace(/\D/g, "").slice(-10) ?? "";
  if (digits.length < 4) return [];
  const rows = await prisma.$queryRaw<{ id: string }[]>`
    SELECT id FROM Lead
    WHERE replace(replace(replace(replace(replace(phone, ' ', ''), '-', ''), '+', ''), '(', ''), ')', '') LIKE ${`%${digits}%`}
    LIMIT 200`;
  return rows.map((r) => r.id);
}

function leadsWhere(filter?: LeadFilter, phoneIds: string[] = []) {
  const q = filter?.search?.trim();
  return {
    ...(q
      ? {
          OR: [
            { name: { contains: q } },
            { email: { contains: q } },
            { phone: { contains: q } },
            ...(phoneIds.length ? [{ id: { in: phoneIds } }] : []),
          ],
        }
      : {}),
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
  filter: LeadFilter | undefined,
  page: number
): Promise<PageResult<Awaited<ReturnType<typeof getAllLeads>>[number]>> {
  const where = leadsWhere(filter, await leadIdsByPhoneDigits(filter?.search));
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
