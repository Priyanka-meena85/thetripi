import { prisma } from "@/lib/db";

export async function getAllCustomers(filter?: { archived?: boolean; search?: string }) {
  return prisma.customer.findMany({
    where: {
      isArchived: filter?.archived ?? false,
      ...(filter?.search
        ? {
            OR: [
              { name: { contains: filter.search } },
              { phone: { contains: filter.search } },
              { email: { contains: filter.search } },
            ],
          }
        : {}),
    },
    orderBy: { createdAt: "desc" },
    include: { assignedTo: { select: { id: true, name: true } }, _count: { select: { bookings: true } } },
  });
}

export async function getCustomerById(id: string) {
  return prisma.customer.findUnique({
    where: { id },
    include: {
      assignedTo: { select: { id: true, name: true } },
      notes: { orderBy: { createdAt: "desc" }, include: { author: { select: { name: true } } } },
      bookings: { orderBy: { createdAt: "desc" } },
      quotations: { orderBy: { createdAt: "desc" } },
      communicationLogs: { orderBy: { createdAt: "desc" }, take: 20 },
    },
  });
}

export async function getCustomerCount() {
  return prisma.customer.count({ where: { isArchived: false } });
}
