"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { logActivity } from "@/lib/db/activity";
import { getSession, requireOwner, requireStaff } from "@/lib/session";
import { formatSequence, yearPrefix } from "@/lib/numbering";
import { sendEmail } from "@/lib/integrations/email";
import { sendWhatsAppMessage } from "@/lib/integrations/whatsapp";
import { createPaymentLink } from "@/lib/integrations/payments-gateway";
import type { BookingStatus, BookingType } from "@/lib/sales";
import { parseForm, requiredText, optionalText, positiveNumber } from "@/lib/validation";
import { BOOKING_STATUSES, BOOKING_TYPES, PAYMENT_METHODS } from "@/lib/sales";
import { oneOf, escapeHtml } from "@/lib/validation";

function revalidateBookingPaths(id?: string) {
  revalidatePath("/admin");
  revalidatePath("/admin/bookings");
  revalidatePath("/admin/payments");
  if (id) revalidatePath(`/admin/bookings/${id}`);
}

export async function nextBookingNumber() {
  await requireStaff();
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
  await requireStaff();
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

const createBookingSchema = z.object({
  customerId: requiredText("Customer"),
  packageTitle: optionalText(),
  totalAmount: positiveNumber("Total amount"),
  travelers: z.coerce.number().int().positive("Travelers must be at least 1").default(1),
  departureDate: optionalText(),
  serviceEndDate: optionalText(),
  packageSlug: optionalText(),
  type: optionalText(),
  referenceNumber: optionalText(),
  notes: optionalText(),
});

export async function createBooking(formData: FormData) {
  await requireStaff();
  const session = await getSession();
  const data = parseForm(createBookingSchema, formData);

  // A trip picked from the list names the booking; otherwise the typed custom title does.
  const pkg = data.packageSlug
    ? await prisma.package.findUnique({ where: { slug: data.packageSlug }, select: { title: true } })
    : null;
  const packageTitle = pkg?.title ?? data.packageTitle;
  if (!packageTitle) throw new Error("packageTitle: Pick a trip or type a custom trip title");

  const booking = await createBookingRecord({
    customerId: data.customerId,
    packageSlug: pkg ? data.packageSlug : null,
    packageTitle,
    type: oneOf(BOOKING_TYPES, data.type, "Type", "PACKAGE"),
    referenceNumber: data.referenceNumber ?? null,
    travelers: data.travelers,
    departureDate: data.departureDate ? new Date(data.departureDate) : null,
    serviceEndDate: data.serviceEndDate ? new Date(data.serviceEndDate) : null,
    totalAmount: data.totalAmount,
    notes: data.notes ?? null,
    createdByName: session?.name,
    createdByUserId: session?.userId,
  });

  redirect(`/admin/bookings/${booking.id}`);
}

export async function changeBookingStatus(id: string, status: BookingStatus) {
  await requireStaff();
  status = oneOf(BOOKING_STATUSES, status, "Status");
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
        html: `<p>Hi ${escapeHtml(booking.customer.name)}, your booking for ${escapeHtml(booking.packageTitle)} is confirmed.</p>`,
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
  await requireStaff();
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

const recordPaymentSchema = z.object({ amount: positiveNumber("Amount") });

export async function recordPayment(id: string, formData: FormData) {
  await requireStaff();
  const session = await getSession();
  const { amount } = parseForm(recordPaymentSchema, formData);
  const method = oneOf(PAYMENT_METHODS, formData.get("method"), "Payment method", "CASH");
  const reference = String(formData.get("reference") ?? "").trim();
  const note = String(formData.get("note") ?? "").trim();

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
  await requireStaff();
  const link = await createPaymentLink({ bookingId: id, amount });
  return link;
}

export async function generateInvoice(id: string) {
  await requireStaff();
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
  await requireStaff();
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
