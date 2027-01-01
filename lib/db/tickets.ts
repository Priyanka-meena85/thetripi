import { prisma } from "@/lib/db";
import type { TicketStatus } from "@/lib/tickets";
import { paginationArgs, pageCount, type PageResult } from "@/lib/pagination";

export async function getAllTickets(filter?: { status?: TicketStatus }) {
  return prisma.supportTicket.findMany({
    where: { ...(filter?.status ? { status: filter.status } : {}) },
    orderBy: { createdAt: "desc" },
    include: { customer: { select: { id: true, name: true, phone: true } }, assignedTo: { select: { id: true, name: true } } },
  });
}

export async function getTicketsPage(
  filter: { status?: TicketStatus } | undefined,
  page: number
): Promise<PageResult<Awaited<ReturnType<typeof getAllTickets>>[number]>> {
  const where = { ...(filter?.status ? { status: filter.status } : {}) };
  const [items, total] = await Promise.all([
    prisma.supportTicket.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: { customer: { select: { id: true, name: true, phone: true } }, assignedTo: { select: { id: true, name: true } } },
      ...paginationArgs(page),
    }),
    prisma.supportTicket.count({ where }),
  ]);
  return { items, total, page, pageSize: paginationArgs(page).take, pageCount: pageCount(total) };
}

export async function getTicketById(id: string) {
  return prisma.supportTicket.findUnique({
    where: { id },
    include: {
      customer: { select: { id: true, name: true, phone: true, email: true } },
      assignedTo: { select: { id: true, name: true } },
      replies: { orderBy: { createdAt: "asc" }, include: { author: { select: { name: true } } } },
    },
  });
}

export async function getOpenTicketCount() {
  return prisma.supportTicket.count({ where: { status: { in: ["OPEN", "IN_PROGRESS"] } } });
}
