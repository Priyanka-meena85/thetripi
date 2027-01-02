"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { logActivity } from "@/lib/db/activity";
import { getSession, requireStaff } from "@/lib/session";
import { formatSequence, yearPrefix } from "@/lib/numbering";
import { sendEmail } from "@/lib/integrations/email";
import { sendWhatsAppMessage } from "@/lib/integrations/whatsapp";
import { computeTotals, type QuotationItem, type BookingType } from "@/lib/sales";
import { createBookingRecord } from "@/lib/db/bookings";
import { parseForm, requiredText, optionalText, nonNegativeNumber } from "@/lib/validation";
import { BOOKING_TYPES } from "@/lib/sales";
import { oneOf, escapeHtml } from "@/lib/validation";

function revalidateQuotationPaths(id?: string) {
  revalidatePath("/admin");
  revalidatePath("/admin/quotations");
  if (id) revalidatePath(`/admin/quotations/${id}`);
}

const createQuotationSchema = z.object({
  customerId: requiredText("Customer"),
  leadId: optionalText(),
  packageSlug: optionalText(),
  title: requiredText("Title"),
  type: optionalText(),
  taxPercent: nonNegativeNumber("Tax percent").default(0),
  validUntil: optionalText(),
  notes: optionalText(),
  itemsJson: optionalText(),
});

export async function createQuotation(formData: FormData) {
  await requireStaff();
  const session = await getSession();
  const data = parseForm(createQuotationSchema, formData);
  const customerId = data.customerId;
  const leadId = data.leadId ?? "";
  const packageSlug = data.packageSlug ?? "";
  const title = data.title;
  const type = oneOf(BOOKING_TYPES, data.type, "Type", "PACKAGE");
  const taxPercent = data.taxPercent;
  const validUntil = data.validUntil ?? "";
  const notes = data.notes ?? "";
  const itemsRaw = data.itemsJson ?? "[]";

  let items: QuotationItem[];
  try {
    items = JSON.parse(itemsRaw);
  } catch {
    throw new Error("Invalid items.");
  }
  if (!items.length) throw new Error("Add at least one line item.");

  const { subtotal, taxAmount, total } = computeTotals(items, taxPercent);

  const count = await prisma.quotation.count({ where: { quotationNumber: { startsWith: yearPrefix("QT") } } });
  const quotationNumber = formatSequence("QT", count + 1);

  const quotation = await prisma.quotation.create({
    data: {
      quotationNumber,
      customerId,
      leadId: leadId || null,
      packageSlug: packageSlug || null,
      title,
      type,
      items: JSON.stringify(items),
      subtotal,
      taxPercent,
      taxAmount,
      total,
      validUntil: validUntil ? new Date(validUntil) : null,
      notes: notes || null,
      createdById: session?.userId ?? null,
    },
  });

  await logActivity({
    userId: session?.userId,
    action: "quotation.created",
    detail: `${session?.name ?? "Someone"} created quotation ${quotation.quotationNumber}`,
  });

  revalidateQuotationPaths();
  redirect(`/admin/quotations/${quotation.id}`);
}

export async function sendQuotation(id: string) {
  await requireStaff();
  const session = await getSession();
  const quotation = await prisma.quotation.update({
    where: { id },
    data: { status: "SENT" },
    include: { customer: true },
  });

  await logActivity({
    userId: session?.userId,
    action: "quotation.sent",
    detail: `${session?.name ?? "Someone"} sent quotation ${quotation.quotationNumber}`,
  });

  if (quotation.customer?.email) {
    await sendEmail({
      to: quotation.customer.email,
      subject: `Your quotation ${quotation.quotationNumber} from TheTripi`,
      html: `<p>Hi ${escapeHtml(quotation.customer.name)}, please find your quotation for ${escapeHtml(quotation.title)} — total ₹${quotation.total.toLocaleString("en-IN")}.</p>`,
      customerId: quotation.customerId,
    });
  }
  if (quotation.customer?.phone) {
    await sendWhatsAppMessage({
      to: quotation.customer.phone,
      template: "quotation_sent",
      vars: { name: quotation.customer.name, quotationNumber: quotation.quotationNumber },
      customerId: quotation.customerId,
    });
  }

  revalidateQuotationPaths(id);
}

export async function acceptQuotation(id: string) {
  await requireStaff();
  const session = await getSession();
  const quotation = await prisma.quotation.update({ where: { id }, data: { status: "ACCEPTED" } });

  await logActivity({
    userId: session?.userId,
    action: "quotation.accepted",
    detail: `${session?.name ?? "Someone"} marked quotation ${quotation.quotationNumber} as accepted`,
  });

  revalidateQuotationPaths(id);
}

export async function rejectQuotation(id: string) {
  await requireStaff();
  const session = await getSession();
  const quotation = await prisma.quotation.update({ where: { id }, data: { status: "REJECTED" } });

  await logActivity({
    userId: session?.userId,
    action: "quotation.rejected",
    detail: `${session?.name ?? "Someone"} marked quotation ${quotation.quotationNumber} as rejected`,
  });

  revalidateQuotationPaths(id);
}

export async function deleteQuotation(id: string) {
  await requireStaff();
  const session = await getSession();
  const quotation = await prisma.quotation.findUnique({ where: { id } });
  if (!quotation) return;
  if (quotation.status !== "DRAFT") {
    throw new Error("Only draft quotations can be deleted.");
  }

  await prisma.quotation.delete({ where: { id } });

  await logActivity({
    userId: session?.userId,
    action: "quotation.deleted",
    detail: `${session?.name ?? "Someone"} deleted draft quotation ${quotation.quotationNumber}`,
  });

  revalidateQuotationPaths();
  redirect("/admin/quotations");
}

export async function createBookingFromQuotation(id: string) {
  await requireStaff();
  const session = await getSession();
  const quotation = await prisma.quotation.findUnique({ where: { id }, include: { customer: true } });
  if (!quotation) throw new Error("Quotation not found.");
  if (quotation.status !== "ACCEPTED") throw new Error("Only accepted quotations can be converted to a booking.");
  if (!quotation.customerId) throw new Error("Quotation has no linked customer.");

  const booking = await createBookingRecord({
    customerId: quotation.customerId,
    leadId: quotation.leadId,
    quotationId: quotation.id,
    packageSlug: quotation.packageSlug,
    packageTitle: quotation.title,
    type: quotation.type as BookingType,
    travelers: 1,
    totalAmount: quotation.total,
    createdByName: session?.name,
    createdByUserId: session?.userId,
  });

  await prisma.quotation.update({ where: { id }, data: { convertedBookingId: booking.id } });

  revalidateQuotationPaths(id);
  redirect(`/admin/bookings/${booking.id}`);
}
