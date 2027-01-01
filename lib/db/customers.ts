import { prisma } from "@/lib/db";
import { paginationArgs, pageCount, type PageResult } from "@/lib/pagination";

function customersWhere(filter?: { archived?: boolean; search?: string }) {
  return {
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
  };
}

export async function getAllCustomers(filter?: { archived?: boolean; search?: string }) {
  return prisma.customer.findMany({
    where: customersWhere(filter),
    orderBy: { createdAt: "desc" },
    include: { assignedTo: { select: { id: true, name: true } }, _count: { select: { bookings: true } } },
  });
}

export async function getCustomersPage(
  filter: { archived?: boolean; search?: string } | undefined,
  page: number
): Promise<PageResult<Awaited<ReturnType<typeof getAllCustomers>>[number]>> {
  const where = customersWhere(filter);
  const [items, total] = await Promise.all([
    prisma.customer.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: { assignedTo: { select: { id: true, name: true } }, _count: { select: { bookings: true } } },
      ...paginationArgs(page),
    }),
    prisma.customer.count({ where }),
  ]);
  return { items, total, page, pageSize: paginationArgs(page).take, pageCount: pageCount(total) };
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
