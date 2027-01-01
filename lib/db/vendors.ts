import { prisma } from "@/lib/db";
import { paginationArgs, pageCount, type PageResult } from "@/lib/pagination";

function vendorsWhere(filter?: { archived?: boolean; search?: string }) {
  return {
    isArchived: filter?.archived ?? false,
    ...(filter?.search
      ? {
          OR: [
            { name: { contains: filter.search } },
            { category: { contains: filter.search } },
            { phone: { contains: filter.search } },
          ],
        }
      : {}),
  };
}

export async function getAllVendors(filter?: { archived?: boolean; search?: string }) {
  return prisma.vendor.findMany({
    where: vendorsWhere(filter),
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { payments: true } } },
  });
}

export async function getVendorsPage(
  filter: { archived?: boolean; search?: string } | undefined,
  page: number
): Promise<PageResult<Awaited<ReturnType<typeof getAllVendors>>[number]>> {
  const where = vendorsWhere(filter);
  const [items, total] = await Promise.all([
    prisma.vendor.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: { _count: { select: { payments: true } } },
      ...paginationArgs(page),
    }),
    prisma.vendor.count({ where }),
  ]);
  return { items, total, page, pageSize: paginationArgs(page).take, pageCount: pageCount(total) };
}

export async function getVendorById(id: string) {
  return prisma.vendor.findUnique({
    where: { id },
    include: {
      payments: {
        orderBy: { createdAt: "desc" },
        include: { recordedBy: { select: { name: true } } },
      },
    },
  });
}

export async function getVendorDueStats() {
  const pending = await prisma.vendorPayment.aggregate({
    where: { status: "PENDING" },
    _sum: { amount: true },
    _count: true,
  });
  return { pendingAmount: pending._sum.amount ?? 0, pendingCount: pending._count };
}
