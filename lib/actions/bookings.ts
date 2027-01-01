"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { logActivity } from "@/lib/db/activity";
import { getSession, requireOwner } from "@/lib/session";
import { formatSequence, yearPrefix } from "@/lib/numbering";
import { sendEmail } from "@/lib/integrations/email";
import { sendWhatsAppMessage } from "@/lib/integrations/whatsapp";
import { createPaymentLink } from "@/lib/integrations/payments-gateway";
import type { BookingStatus, BookingType, PaymentMethod } from "@/lib/sales";

function revalidateBookingPaths(id?: string) {
  revalidatePath("/admin");
  revalidatePath("/admin/bookings");
  revalidatePath("/admin/payments");
  if (id) revalidatePath(`/admin/bookings/${id}`);
}

export async function nextBookingNumber() {
  const count = await prisma.booking.count({ where: { bookingNumber: { startsWith: yearPrefix("BK") } } });
  return formatSequence("BK", count + 1);
}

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

  revalidateBookingPaths();
  return booking;
}

export async function createBooking(formData: FormData) {
  const session = await getSession();
  const customerId = String(formData.get("customerId") ?? "").trim();
  const packageTitle = String(formData.get("packageTitle") ?? "").trim();
  const totalAmount = Number(formData.get("totalAmount") ?? 0);
  const travelers = Number(formData.get("travelers") ?? 1) || 1;
  const departureDate = String(formData.get("departureDate") ?? "").trim();
  const serviceEndDate = String(formData.get("serviceEndDate") ?? "").trim();
  const packageSlug = String(formData.get("packageSlug") ?? "").trim();
  const type = (String(formData.get("type") ?? "PACKAGE").trim() as BookingType) || "PACKAGE";
  const referenceNumber = String(formData.get("referenceNumber") ?? "").trim();
  const notes = String(formData.get("notes") ?? "").trim();

  if (!customerId || !packageTitle || !totalAmount) {
    throw new Error("Customer, package/trip title and total amount are required.");
  }

  const booking = await createBookingRecord({
    customerId,
    packageSlug: packageSlug || null,
    packageTitle,
    type,
    referenceNumber: referenceNumber || null,
    travelers,
    departureDate: departureDate ? new Date(departureDate) : null,
    serviceEndDate: serviceEndDate ? new Date(serviceEndDate) : null,
    totalAmount,
    notes: notes || null,
    createdByName: session?.name,
    createdByUserId: session?.userId,
  });

  redirect(`/admin/bookings/${booking.id}`);
}

export async function changeBookingStatus(id: string, status: BookingStatus) {
  const session = await getSession();
  const booking = await prisma.booking.update({
    where: { id },
    data: { status },
    include: { customer: true },
  });

  await logActivity({
    userId: session?.userId,
    action: "booking.status_changed",
    detail: `${session?.name ?? "Someone"} marked ${booking.bookingNumber} as ${status.toLowerCase()}`,
  });

  if (status === "CONFIRMED") {
    if (booking.customer.email) {
      await sendEmail({
        to: booking.customer.email,
        subject: `Your booking ${booking.bookingNumber} is confirmed`,
        html: `<p>Hi ${booking.customer.name}, your booking for ${booking.packageTitle} is confirmed.</p>`,
        customerId: booking.customerId,
      });
    }
    await sendWhatsAppMessage({
      to: booking.customer.phone,
      template: "booking_confirmed",
      vars: { name: booking.customer.name, bookingNumber: booking.bookingNumber, trip: booking.packageTitle },
      customerId: booking.customerId,
    });
  }

  revalidateBookingPaths(id);
}

export async function assignBooking(id: string, assignedToId: string | null) {
  const session = await getSession();
  const booking = await prisma.booking.update({ where: { id }, data: { assignedToId } });

  let detail = `${session?.name ?? "Someone"} unassigned ${booking.bookingNumber}`;
  if (assignedToId) {
    const assignee = await prisma.user.findUnique({ where: { id: assignedToId } });
    detail = `${session?.name ?? "Someone"} assigned ${booking.bookingNumber} to ${assignee?.name ?? "a teammate"}`;
  }

  await logActivity({ userId: session?.userId, action: "booking.assigned", detail });
  revalidateBookingPaths(id);
}

export async function recordPayment(id: string, formData: FormData) {
  const session = await getSession();
  const amount = Number(formData.get("amount") ?? 0);
  const method = String(formData.get("method") ?? "CASH") as PaymentMethod;
  const reference = String(formData.get("reference") ?? "").trim();
  const note = String(formData.get("note") ?? "").trim();

  if (!amount || amount <= 0) throw new Error("Enter a valid payment amount.");

  const booking = await prisma.booking.findUnique({ where: { id } });
  if (!booking) throw new Error("Booking not found.");

  await prisma.payment.create({
    data: {
      bookingId: id,
      amount,
      method,
      reference: reference || null,
      note: note || null,
      recordedById: session?.userId ?? null,
    },
  });

  await prisma.booking.update({ where: { id }, data: { amountPaid: booking.amountPaid + amount } });

  await logActivity({
    userId: session?.userId,
    action: "payment.recorded",
    detail: `${session?.name ?? "Someone"} recorded a payment of ₹${amount.toLocaleString("en-IN")} on ${booking.bookingNumber}`,
  });

  revalidateBookingPaths(id);
}

export async function generatePaymentLinkAction(id: string, amount: number) {
  const link = await createPaymentLink({ bookingId: id, amount });
  return link;
}

export async function generateInvoice(id: string) {
  const session = await getSession();
  const booking = await prisma.booking.findUnique({ where: { id } });
  if (!booking) throw new Error("Booking not found.");

  const count = await prisma.invoice.count({ where: { invoiceNumber: { startsWith: yearPrefix("INV") } } });
  const invoiceNumber = formatSequence("INV", count + 1);

  const items = [
    {
      description: booking.packageTitle,
      quantity: booking.travelers,
      unitPrice: Math.round(booking.totalAmount / booking.travelers),
      amount: booking.totalAmount,
    },
  ];

  const invoice = await prisma.invoice.create({
    data: {
      invoiceNumber,
      bookingId: id,
      items: JSON.stringify(items),
      subtotal: booking.totalAmount,
      taxPercent: 0,
      taxAmount: 0,
      total: booking.totalAmount,
    },
  });

  await logActivity({
    userId: session?.userId,
    action: "invoice.generated",
    detail: `${session?.name ?? "Someone"} generated invoice ${invoice.invoiceNumber} for ${booking.bookingNumber}`,
  });

  revalidateBookingPaths(id);
}

export async function cancelInvoice(invoiceId: string, bookingId: string) {
  const owner = await requireOwner();
  if (!owner) throw new Error("Only the owner can cancel an invoice.");

  const invoice = await prisma.invoice.update({
    where: { id: invoiceId },
    data: { status: "CANCELLED", cancelledAt: new Date(), cancelledById: owner.userId },
  });

  await logActivity({
    userId: owner.userId,
    action: "invoice.cancelled",
    detail: `${owner.name} cancelled invoice ${invoice.invoiceNumber}`,
  });

  revalidateBookingPaths(bookingId);
}
