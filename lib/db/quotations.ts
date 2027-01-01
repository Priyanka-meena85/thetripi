import { prisma } from "@/lib/db";
import type { QuotationStatus, QuotationItem } from "@/lib/sales";

export async function getAllQuotations(filter?: { status?: QuotationStatus }) {
  return prisma.quotation.findMany({
    where: filter?.status ? { status: filter.status } : {},
    orderBy: { createdAt: "desc" },
    include: { customer: { select: { id: true, name: true, phone: true } }, lead: { select: { id: true, name: true } } },
  });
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
