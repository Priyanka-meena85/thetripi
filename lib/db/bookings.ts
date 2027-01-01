import { prisma } from "@/lib/db";
import type { BookingStatus } from "@/lib/sales";

export async function getAllBookings(filter?: { status?: BookingStatus; search?: string }) {
  return prisma.booking.findMany({
    where: {
      ...(filter?.status ? { status: filter.status } : {}),
      ...(filter?.search
        ? {
            OR: [
              { bookingNumber: { contains: filter.search } },
              { packageTitle: { contains: filter.search } },
              { customer: { name: { contains: filter.search } } },
            ],
          }
        : {}),
    },
    orderBy: { createdAt: "desc" },
    include: { customer: { select: { id: true, name: true, phone: true } }, assignedTo: { select: { id: true, name: true } } },
  });
}

export async function getBookingById(id: string) {
  return prisma.booking.findUnique({
    where: { id },
    include: {
      customer: { select: { id: true, name: true, phone: true, email: true } },
      assignedTo: { select: { id: true, name: true } },
      payments: { orderBy: { createdAt: "desc" }, include: { recordedBy: { select: { name: true } } } },
      invoices: { orderBy: { issuedAt: "desc" } },
      refunds: {
        orderBy: { createdAt: "desc" },
        include: { requestedBy: { select: { name: true } }, approvedBy: { select: { name: true } } },
      },
    },
  });
}

export async function getBookingStats() {
  const [active, completed, cancelled, pending, payments, processedRefunds] = await Promise.all([
    prisma.booking.count({ where: { status: { in: ["PENDING", "CONFIRMED"] } } }),
    prisma.booking.count({ where: { status: "COMPLETED" } }),
    prisma.booking.count({ where: { status: "CANCELLED" } }),
    prisma.booking.count({ where: { status: "PENDING" } }),
    prisma.payment.aggregate({ where: { status: "SUCCESS" }, _sum: { amount: true } }),
    prisma.refund.aggregate({ where: { status: "PROCESSED" }, _sum: { amount: true } }),
  ]);

  const outstandingRows = await prisma.booking.findMany({
    where: { status: { in: ["PENDING", "CONFIRMED", "COMPLETED"] } },
    select: { totalAmount: true, amountPaid: true },
  });
  const outstandingDues = outstandingRows.reduce((sum, b) => sum + Math.max(b.totalAmount - b.amountPaid, 0), 0);

  const pendingRefunds = await prisma.refund.count({ where: { status: "REQUESTED" } });

  return {
    activeBookings: active,
    completedBookings: completed,
    cancelledBookings: cancelled,
    pendingBookings: pending,
    totalRevenue: (payments._sum.amount ?? 0) - (processedRefunds._sum.amount ?? 0),
    outstandingDues,
    pendingRefunds,
  };
}

function dateKey(d: Date) {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export async function getRevenueTrend(days = 30) {
  const since = new Date();
  since.setHours(0, 0, 0, 0);
  since.setDate(since.getDate() - (days - 1));

  const payments = await prisma.payment.findMany({
    where: { status: "SUCCESS", createdAt: { gte: since } },
    select: { createdAt: true, amount: true },
  });

  const totals = new Map<string, number>();
  for (let i = 0; i < days; i++) {
    const d = new Date(since);
    d.setDate(d.getDate() + i);
    totals.set(dateKey(d), 0);
  }
  for (const payment of payments) {
    const key = dateKey(payment.createdAt);
    if (totals.has(key)) totals.set(key, (totals.get(key) ?? 0) + payment.amount);
  }

  return Array.from(totals.entries()).map(([date, amount]) => ({ date, amount }));
}

export async function getBookingCountByStatus() {
  const rows = await prisma.booking.groupBy({ by: ["status"], _count: { _all: true } });
  return Object.fromEntries(rows.map((r) => [r.status, r._count._all])) as Record<string, number>;
}
