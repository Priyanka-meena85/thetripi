"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { logActivity } from "@/lib/db/activity";
import { getSession, requireOwner } from "@/lib/session";
import { sendEmail } from "@/lib/integrations/email";

function revalidateRefundPaths(bookingId?: string) {
  revalidatePath("/admin");
  revalidatePath("/admin/refunds");
  if (bookingId) revalidatePath(`/admin/bookings/${bookingId}`);
}

export async function requestRefund(bookingId: string, formData: FormData) {
  const session = await getSession();
  const amount = Number(formData.get("amount") ?? 0);
  const reason = String(formData.get("reason") ?? "").trim();
  const paymentId = String(formData.get("paymentId") ?? "").trim();

  if (!amount || amount <= 0) throw new Error("Enter a valid refund amount.");
  if (!reason) throw new Error("A reason is required.");

  const booking = await prisma.booking.findUnique({ where: { id: bookingId } });
  if (!booking) throw new Error("Booking not found.");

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
      html: `<p>${session?.name ?? "A teammate"} requested a refund of ₹${amount.toLocaleString("en-IN")} for ${reason}.</p>`,
      customerId: booking.customerId,
    });
  }

  revalidateRefundPaths(bookingId);
}

export async function approveRefund(id: string) {
  const owner = await requireOwner();
  if (!owner) throw new Error("Only the owner can approve a refund.");

  const refund = await prisma.refund.update({
    where: { id },
    data: { status: "APPROVED", approvedById: owner.userId },
    include: { booking: true },
  });

  await logActivity({
    userId: owner.userId,
    action: "refund.approved",
    detail: `${owner.name} approved a ₹${refund.amount.toLocaleString("en-IN")} refund on ${refund.booking.bookingNumber}`,
  });

  revalidateRefundPaths(refund.bookingId);
}

export async function rejectRefund(id: string) {
  const owner = await requireOwner();
  if (!owner) throw new Error("Only the owner can reject a refund.");

  const refund = await prisma.refund.update({
    where: { id },
    data: { status: "REJECTED", approvedById: owner.userId },
    include: { booking: true },
  });

  await logActivity({
    userId: owner.userId,
    action: "refund.rejected",
    detail: `${owner.name} rejected a ₹${refund.amount.toLocaleString("en-IN")} refund on ${refund.booking.bookingNumber}`,
  });

  revalidateRefundPaths(refund.bookingId);
}

export async function markRefundProcessed(id: string) {
  const owner = await requireOwner();
  if (!owner) throw new Error("Only the owner can mark a refund as processed.");

  const refund = await prisma.refund.update({
    where: { id },
    data: { status: "PROCESSED", processedAt: new Date() },
    include: { booking: true },
  });

  await prisma.booking.update({
    where: { id: refund.bookingId },
    data: { amountPaid: Math.max(refund.booking.amountPaid - refund.amount, 0) },
  });

  await logActivity({
    userId: owner.userId,
    action: "refund.processed",
    detail: `${owner.name} processed a ₹${refund.amount.toLocaleString("en-IN")} refund on ${refund.booking.bookingNumber}`,
  });

  revalidateRefundPaths(refund.bookingId);
}
