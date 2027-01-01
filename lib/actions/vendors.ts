"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { logActivity } from "@/lib/db/activity";
import { getSession } from "@/lib/session";

function revalidateVendorPaths(id?: string) {
  revalidatePath("/admin");
  revalidatePath("/admin/vendors");
  if (id) revalidatePath(`/admin/vendors/${id}`);
}

export async function createVendor(formData: FormData) {
  const session = await getSession();
  const name = String(formData.get("name") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();

  if (!name || !category) {
    throw new Error("Name and category are required.");
  }

  const vendor = await prisma.vendor.create({
    data: {
      name,
      category,
      phone: String(formData.get("phone") ?? "").trim() || null,
      email: String(formData.get("email") ?? "").trim() || null,
      address: String(formData.get("address") ?? "").trim() || null,
      notes: String(formData.get("notes") ?? "").trim() || null,
    },
  });

  await logActivity({
    userId: session?.userId,
    action: "vendor.created",
    detail: `${session?.name ?? "Someone"} added vendor ${vendor.name}`,
  });

  revalidateVendorPaths();
  redirect(`/admin/vendors/${vendor.id}`);
}

export async function archiveVendor(id: string) {
  const session = await getSession();
  const vendor = await prisma.vendor.update({ where: { id }, data: { isArchived: true } });

  await logActivity({
    userId: session?.userId,
    action: "vendor.archived",
    detail: `${session?.name ?? "Someone"} archived vendor ${vendor.name}`,
  });

  revalidateVendorPaths(id);
}

export async function restoreVendor(id: string) {
  const session = await getSession();
  const vendor = await prisma.vendor.update({ where: { id }, data: { isArchived: false } });

  await logActivity({
    userId: session?.userId,
    action: "vendor.restored",
    detail: `${session?.name ?? "Someone"} restored vendor ${vendor.name}`,
  });

  revalidateVendorPaths(id);
}

export async function recordVendorPayment(vendorId: string, formData: FormData) {
  const session = await getSession();
  const amount = Number(formData.get("amount"));
  if (!amount || amount <= 0) throw new Error("Amount must be greater than zero.");

  const dueDateRaw = String(formData.get("dueDate") ?? "").trim();
  const bookingId = String(formData.get("bookingId") ?? "").trim() || null;
  const status = formData.get("status") === "PAID" ? "PAID" : "PENDING";

  const vendor = await prisma.vendor.update({
    where: { id: vendorId },
    data: {
      payments: {
        create: {
          amount,
          status,
          dueDate: dueDateRaw ? new Date(dueDateRaw) : null,
          paidAt: status === "PAID" ? new Date() : null,
          note: String(formData.get("note") ?? "").trim() || null,
          bookingId,
          recordedById: session?.userId ?? null,
        },
      },
    },
  });

  await logActivity({
    userId: session?.userId,
    action: "vendor.payment_recorded",
    detail: `${session?.name ?? "Someone"} recorded a ${status === "PAID" ? "paid" : "pending"} payment of ₹${amount} for ${vendor.name}`,
  });

  revalidateVendorPaths(vendorId);
}

export async function markVendorPaymentPaid(paymentId: string, vendorId: string) {
  const session = await getSession();
  await prisma.vendorPayment.update({ where: { id: paymentId }, data: { status: "PAID", paidAt: new Date() } });

  await logActivity({
    userId: session?.userId,
    action: "vendor.payment_paid",
    detail: `${session?.name ?? "Someone"} marked a vendor payment as paid`,
  });

  revalidateVendorPaths(vendorId);
}
