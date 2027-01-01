import { prisma } from "@/lib/db";
import type { QuotationStatus, QuotationItem } from "@/lib/sales";
import { paginationArgs, pageCount, type PageResult } from "@/lib/pagination";

export async function getAllQuotations(filter?: { status?: QuotationStatus }) {
  return prisma.quotation.findMany({
    where: filter?.status ? { status: filter.status } : {},
    orderBy: { createdAt: "desc" },
    include: { customer: { select: { id: true, name: true, phone: true } }, lead: { select: { id: true, name: true } } },
  });
}

export async function getQuotationsPage(
  filter: { status?: QuotationStatus } | undefined,
  page: number
): Promise<PageResult<Awaited<ReturnType<typeof getAllQuotations>>[number]>> {
  const where = filter?.status ? { status: filter.status } : {};
  const [items, total] = await Promise.all([
    prisma.quotation.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: { customer: { select: { id: true, name: true, phone: true } }, lead: { select: { id: true, name: true } } },
      ...paginationArgs(page),
    }),
    prisma.quotation.count({ where }),
  ]);
  return { items, total, page, pageSize: paginationArgs(page).take, pageCount: pageCount(total) };
}

export async function getQuotationById(id: string) {
  const row = await prisma.quotation.findUnique({
    where: { id },
    include: {
      customer: { select: { id: true, name: true, phone: true, email: true } },
      lead: { select: { id: true, name: true } },
      createdBy: { select: { name: true } },
    },
  });
  if (!row) return null;
  return { ...row, items: JSON.parse(row.items) as QuotationItem[] };
}

export async function getQuotationCountByStatus() {
  const rows = await prisma.quotation.groupBy({ by: ["status"], _count: { _all: true } });
  return Object.fromEntries(rows.map((r) => [r.status, r._count._all])) as Record<string, number>;
}
