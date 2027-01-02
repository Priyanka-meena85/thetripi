"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { logActivity } from "@/lib/db/activity";
import { getSession, requireOwner, requireStaff } from "@/lib/session";
import { sendEmail } from "@/lib/integrations/email";
import { parseForm, requiredText, optionalText, positiveNumber } from "@/lib/validation";
import { escapeHtml } from "@/lib/validation";

function revalidateRefundPaths(bookingId?: string) {
  revalidatePath("/admin");
  revalidatePath("/admin/refunds");
  if (bookingId) revalidatePath(`/admin/bookings/${bookingId}`);
}

const requestRefundSchema = z.object({
  amount: positiveNumber("Amount"),
  reason: requiredText("Reason"),
  paymentId: optionalText(),
});

export async function requestRefund(bookingId: string, formData: FormData) {
  await requireStaff();
  const session = await getSession();
  const { amount, reason, paymentId } = parseForm(requestRefundSchema, formData);

  const booking = await prisma.booking.findUnique({ where: { id: bookingId } });
  if (!booking) throw new Error("Booking not found.");

  // A refund can't exceed what was paid, minus refunds already requested or granted.
  const committed = await prisma.refund.aggregate({
    where: { bookingId, status: { in: ["REQUESTED", "APPROVED", "PROCESSED"] } },
    _sum: { amount: true },
  });
  const refundable = booking.amountPaid - (committed._sum.amount ?? 0);
  if (amount > refundable) {
    throw new Error(`Refund can't exceed ₹${Math.max(refundable, 0).toLocaleString("en-IN")} (amount paid minus open refunds).`);
  }

  await prisma.refund.create({
    data: {
      bookingId,
      paymentId: paymentId || null,
      amount,
      reason,
      requestedById: session?.userId ?? null,
    },
  });

  await logActivity({
    userId: session?.userId,
    action: "refund.requested",
    detail: `${session?.name ?? "Someone"} requested a ₹${amount.toLocaleString("en-IN")} refund on ${booking.bookingNumber}`,
  });

  const owner = await prisma.user.findFirst({ where: { role: "OWNER" } });
  if (owner) {
    await sendEmail({
      to: owner.email,
      subject: `Refund requested for ${booking.bookingNumber}`,
      html: `<p>${escapeHtml(session?.name ?? "A teammate")} requested a refund of ₹${amount.toLocaleString("en-IN")} for ${escapeHtml(reason)}.</p>`,
      customerId: booking.customerId,
    });
  }

  revalidateRefundPaths(bookingId);
}

export async function approveRefund(id: string) {
  await requireStaff();
  const owner = await requireOwner();
  if (!owner) throw new Error("Only the owner can approve a refund.");

  // Only move the refund on from the expected step, so a double click or a stale
  // page can't approve a rejected refund or process one twice.
  const { count } = await prisma.refund.updateMany({
    where: { id, status: "REQUESTED" },
    data: { status: "APPROVED", approvedById: owner.userId },
  });
  if (count !== 1) throw new Error("This refund has already moved on. Refresh the page.");
  const refund = await prisma.refund.findUniqueOrThrow({ where: { id }, include: { booking: true } });

  await logActivity({
    userId: owner.userId,
    action: "refund.approved",
    detail: `${owner.name} approved a ₹${refund.amount.toLocaleString("en-IN")} refund on ${refund.booking.bookingNumber}`,
  });

  revalidateRefundPaths(refund.bookingId);
}

export async function rejectRefund(id: string) {
  await requireStaff();
  const owner = await requireOwner();
  if (!owner) throw new Error("Only the owner can reject a refund.");

  // Only move the refund on from the expected step, so a double click or a stale
  // page can't approve a rejected refund or process one twice.
  const { count } = await prisma.refund.updateMany({
    where: { id, status: "REQUESTED" },
    data: { status: "REJECTED", approvedById: owner.userId },
  });
  if (count !== 1) throw new Error("This refund has already moved on. Refresh the page.");
  const refund = await prisma.refund.findUniqueOrThrow({ where: { id }, include: { booking: true } });

  await logActivity({
    userId: owner.userId,
    action: "refund.rejected",
    detail: `${owner.name} rejected a ₹${refund.amount.toLocaleString("en-IN")} refund on ${refund.booking.bookingNumber}`,
  });

  revalidateRefundPaths(refund.bookingId);
}

export async function markRefundProcessed(id: string) {
  await requireStaff();
  const owner = await requireOwner();
  if (!owner) throw new Error("Only the owner can mark a refund as processed.");

  // Only move the refund on from the expected step, so a double click or a stale
  // page can't approve a rejected refund or process one twice.
  const { count } = await prisma.refund.updateMany({
    where: { id, status: "APPROVED" },
    data: { status: "PROCESSED", processedAt: new Date() },
  });
  if (count !== 1) throw new Error("This refund has already moved on. Refresh the page.");
  const refund = await prisma.refund.findUniqueOrThrow({ where: { id }, include: { booking: true } });

  await prisma.booking.update({
    where: { id: refund.bookingId },
    data: { amountPaid: { decrement: Math.min(refund.amount, refund.booking.amountPaid) } },
  });

  await logActivity({
    userId: owner.userId,
    action: "refund.processed",
    detail: `${owner.name} processed a ₹${refund.amount.toLocaleString("en-IN")} refund on ${refund.booking.bookingNumber}`,
  });

  revalidateRefundPaths(refund.bookingId);
}
