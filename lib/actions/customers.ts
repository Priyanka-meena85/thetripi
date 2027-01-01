"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { logActivity } from "@/lib/db/activity";
import { getSession, requireStaff } from "@/lib/session";
import { parseForm, requiredText, optionalText, phoneField, optionalEmailField } from "@/lib/validation";

function revalidateCustomerPaths(id?: string) {
  revalidatePath("/admin");
  revalidatePath("/admin/customers");
  if (id) revalidatePath(`/admin/customers/${id}`);
}

const createCustomerSchema = z.object({
  name: requiredText("Name"),
  phone: phoneField(),
  email: optionalEmailField(),
  address: optionalText(),
  tags: optionalText(),
});

export async function createCustomer(formData: FormData) {
  await requireStaff();
  const session = await getSession();
  const data = parseForm(createCustomerSchema, formData);

  const existing = await prisma.customer.findUnique({ where: { phone: data.phone } });
  if (existing) throw new Error("A customer with that phone number already exists.");

  const customer = await prisma.customer.create({
    data: {
      name: data.name,
      phone: data.phone,
      email: data.email ?? null,
      address: data.address ?? null,
      tags: JSON.stringify(
        (data.tags ?? "")
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      ),
    },
  });

  await logActivity({
    userId: session?.userId,
    action: "customer.created",
    detail: `${session?.name ?? "Someone"} added customer ${customer.name}`,
  });

  revalidateCustomerPaths();
  redirect(`/admin/customers/${customer.id}`);
}

export async function convertLeadToCustomer(leadId: string) {
  await requireStaff();
  const session = await getSession();
  const lead = await prisma.lead.findUnique({ where: { id: leadId } });
  if (!lead) throw new Error("Lead not found.");

  let customer = await prisma.customer.findUnique({ where: { phone: lead.phone } });
  if (!customer) {
    customer = await prisma.customer.create({
      data: { name: lead.name, phone: lead.phone, email: lead.email },
    });
  }

  await prisma.lead.update({ where: { id: leadId }, data: { customerId: customer.id, status: "CONVERTED" } });

  await logActivity({
    userId: session?.userId,
    action: "customer.created",
    detail: `${session?.name ?? "Someone"} converted lead ${lead.name} into a customer`,
  });

  revalidatePath("/admin/leads");
  revalidatePath(`/admin/leads/${leadId}`);
  revalidateCustomerPaths();
  redirect(`/admin/customers/${customer.id}`);
}

export async function archiveCustomer(id: string) {
  await requireStaff();
  const session = await getSession();
  const customer = await prisma.customer.update({ where: { id }, data: { isArchived: true } });

  await logActivity({
    userId: session?.userId,
    action: "customer.archived",
    detail: `${session?.name ?? "Someone"} archived customer ${customer.name}`,
  });

  revalidateCustomerPaths(id);
}

export async function restoreCustomer(id: string) {
  await requireStaff();
  const session = await getSession();
  const customer = await prisma.customer.update({ where: { id }, data: { isArchived: false } });

  await logActivity({
    userId: session?.userId,
    action: "customer.restored",
    detail: `${session?.name ?? "Someone"} restored customer ${customer.name}`,
  });

  revalidateCustomerPaths(id);
}

export async function assignCustomer(id: string, assignedToId: string | null) {
  await requireStaff();
  const session = await getSession();
  const customer = await prisma.customer.update({ where: { id }, data: { assignedToId } });

  let detail = `${session?.name ?? "Someone"} unassigned ${customer.name}`;
  if (assignedToId) {
    const assignee = await prisma.user.findUnique({ where: { id: assignedToId } });
    detail = `${session?.name ?? "Someone"} assigned ${customer.name} to ${assignee?.name ?? "a teammate"}`;
  }

  await logActivity({ userId: session?.userId, action: "customer.assigned", detail });
  revalidateCustomerPaths(id);
}

const preferencesSchema = z.object({
  budgetNotes: optionalText(),
  dietaryNotes: optionalText(),
  travelStyleNotes: optionalText(),
});

export async function updateCustomerPreferences(id: string, formData: FormData) {
  await requireStaff();
  const session = await getSession();
  const data = parseForm(preferencesSchema, formData);

  const customer = await prisma.customer.update({
    where: { id },
    data: {
      budgetNotes: data.budgetNotes ?? null,
      dietaryNotes: data.dietaryNotes ?? null,
      travelStyleNotes: data.travelStyleNotes ?? null,
    },
  });

  await logActivity({
    userId: session?.userId,
    action: "customer.preferences_updated",
    detail: `${session?.name ?? "Someone"} updated trip preferences for ${customer.name}`,
  });

  revalidateCustomerPaths(id);
}

export async function addCustomerNote(id: string, formData: FormData) {
  await requireStaff();
  const session = await getSession();
  const text = String(formData.get("text") ?? "").trim();
  if (!text) return;

  await prisma.customerNote.create({ data: { customerId: id, text, authorId: session?.userId ?? null } });
  revalidateCustomerPaths(id);
}
