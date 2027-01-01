import { prisma } from "@/lib/db";

export async function getAllVendors(filter?: { archived?: boolean; search?: string }) {
  return prisma.vendor.findMany({
    where: {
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
    },
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { payments: true } } },
  });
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
