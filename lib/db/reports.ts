import { prisma } from "@/lib/db";

export async function getReportSummary({ from, to }: { from: Date; to: Date }) {
  const range = { gte: from, lte: to };

  const [newLeads, convertedLeads, newBookings, payments, processedRefunds, newCustomers] = await Promise.all([
    prisma.lead.count({ where: { createdAt: range } }),
    prisma.lead.count({ where: { createdAt: range, status: "CONVERTED" } }),
    prisma.booking.count({ where: { createdAt: range } }),
    prisma.payment.aggregate({ where: { status: "SUCCESS", createdAt: range }, _sum: { amount: true } }),
    prisma.refund.aggregate({ where: { status: "PROCESSED", createdAt: range }, _sum: { amount: true } }),
    prisma.customer.count({ where: { createdAt: range } }),
  ]);

  return {
    newLeads,
    convertedLeads,
    newBookings,
    newCustomers,
    revenue: (payments._sum.amount ?? 0) - (processedRefunds._sum.amount ?? 0),
  };
}

export async function getBookingsInRange({ from, to }: { from: Date; to: Date }) {
  return prisma.booking.findMany({
    where: { createdAt: { gte: from, lte: to } },
    orderBy: { createdAt: "desc" },
    include: { customer: { select: { name: true } } },
  });
}
