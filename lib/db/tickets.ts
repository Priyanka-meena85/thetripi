import { prisma } from "@/lib/db";
import type { TicketStatus } from "@/lib/tickets";

export async function getAllTickets(filter?: { status?: TicketStatus }) {
  return prisma.supportTicket.findMany({
    where: { ...(filter?.status ? { status: filter.status } : {}) },
    orderBy: { createdAt: "desc" },
    include: { customer: { select: { id: true, name: true, phone: true } }, assignedTo: { select: { id: true, name: true } } },
  });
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
