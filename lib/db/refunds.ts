import { prisma } from "@/lib/db";

export async function getAllRefunds() {
  return prisma.refund.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      booking: { select: { id: true, bookingNumber: true, customer: { select: { name: true } } } },
      requestedBy: { select: { name: true } },
      approvedBy: { select: { name: true } },
    },
  });
}
