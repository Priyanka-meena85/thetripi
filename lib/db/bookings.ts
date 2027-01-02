import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { logActivity } from "@/lib/db/activity";
import { formatSequence, yearPrefix } from "@/lib/numbering";
import type { BookingStatus, BookingType } from "@/lib/sales";
import { paginationArgs, pageCount, type PageResult } from "@/lib/pagination";

function bookingsWhere(filter?: { status?: BookingStatus; search?: string }) {
  return {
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
  };
}

export async function getAllBookings(filter?: { status?: BookingStatus; search?: string }) {
  return prisma.booking.findMany({
    where: bookingsWhere(filter),
    orderBy: { createdAt: "desc" },
    include: { customer: { select: { id: true, name: true, phone: true } }, assignedTo: { select: { id: true, name: true } } },
  });
}

export async function getBookingsPage(
  filter: { status?: BookingStatus; search?: string } | undefined,
  page: number
): Promise<PageResult<Awaited<ReturnType<typeof getAllBookings>>[number]>> {
  const where = bookingsWhere(filter);
  const [items, total] = await Promise.all([
    prisma.booking.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: { customer: { select: { id: true, name: true, phone: true } }, assignedTo: { select: { id: true, name: true } } },
      ...paginationArgs(page),
    }),
    prisma.booking.count({ where }),
  ]);
  return { items, total, page, pageSize: paginationArgs(page).take, pageCount: pageCount(total) };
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

async function nextBookingNumber() {
  const count = await prisma.booking.count({ where: { bookingNumber: { startsWith: yearPrefix("BK") } } });
  return formatSequence("BK", count + 1);
}

/**
 * Creates a booking row. Server-only helper: callers (server actions) must check
 * the session first. It lives here rather than in lib/actions so it isn't exposed
 * as a callable server action.
 */
export async function createBookingRecord(input: {
  customerId: string;
  leadId?: string | null;
  quotationId?: string | null;
  packageSlug?: string | null;
  packageTitle: string;
  type?: BookingType;
  referenceNumber?: string | null;
  travelers: number;
  departureDate?: Date | null;
  serviceEndDate?: Date | null;
  totalAmount: number;
  notes?: string | null;
  createdByName?: string;
  createdByUserId?: string;
}) {
  const bookingNumber = await nextBookingNumber();

  const booking = await prisma.booking.create({
    data: {
      bookingNumber,
      customerId: input.customerId,
      leadId: input.leadId ?? null,
      quotationId: input.quotationId ?? null,
      packageSlug: input.packageSlug ?? null,
      packageTitle: input.packageTitle,
      type: input.type ?? "PACKAGE",
      referenceNumber: input.referenceNumber ?? null,
      travelers: input.travelers,
      departureDate: input.departureDate ?? null,
      serviceEndDate: input.serviceEndDate ?? null,
      totalAmount: input.totalAmount,
      notes: input.notes ?? null,
    },
  });

  await logActivity({
    userId: input.createdByUserId,
    action: "booking.created",
    detail: `${input.createdByName ?? "Someone"} created booking ${booking.bookingNumber}`,
  });

  revalidatePath("/admin");
  revalidatePath("/admin/bookings");
  return booking;
}
