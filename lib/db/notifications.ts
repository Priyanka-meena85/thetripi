import { prisma } from "@/lib/db";

export async function getNotifications() {
  const [pendingRefunds, unassignedNewLeads, openTickets, overdueFollowUps] = await Promise.all([
    prisma.refund.findMany({
      where: { status: "REQUESTED" },
      orderBy: { createdAt: "desc" },
      take: 5,
      include: { booking: { select: { bookingNumber: true } } },
    }),
    prisma.lead.findMany({
      where: { status: "NEW", assignedToId: null },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.supportTicket.findMany({
      where: { status: { in: ["OPEN", "IN_PROGRESS"] } },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.lead.findMany({
      where: {
        status: { in: ["NEW", "CONTACTED"] },
        followUpDate: { lt: new Date() },
      },
      orderBy: { followUpDate: "asc" },
      take: 5,
    }),
  ]);

  const items = [
    ...pendingRefunds.map((r) => ({
      id: `refund-${r.id}`,
      label: `Refund requested on ${r.booking.bookingNumber}`,
      href: `/admin/refunds`,
    })),
    ...unassignedNewLeads.map((l) => ({
      id: `lead-${l.id}`,
      label: `New unassigned lead: ${l.name}`,
      href: `/admin/leads/${l.id}`,
    })),
    ...openTickets.map((t) => ({
      id: `ticket-${t.id}`,
      label: `Open ticket: ${t.subject}`,
      href: `/admin/tickets/${t.id}`,
    })),
    ...overdueFollowUps.map((l) => ({
      id: `followup-${l.id}`,
      label: `Follow-up overdue: ${l.name}`,
      href: `/admin/leads/${l.id}`,
    })),
  ];

  return { items, count: items.length };
}
