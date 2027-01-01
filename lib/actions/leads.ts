"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { logActivity } from "@/lib/db/activity";
import { getSession } from "@/lib/session";
import type { LeadStatus } from "@/lib/leads";

function revalidateLeadPaths(id?: string) {
  revalidatePath("/admin");
  revalidatePath("/admin/leads");
  if (id) revalidatePath(`/admin/leads/${id}`);
}

export async function createLeadPublic(input: {
  name: string;
  phone: string;
  email?: string;
  message?: string;
  source: string;
  packageSlug?: string;
}) {
  const name = input.name.trim();
  const phone = input.phone.trim();

  if (!name || !phone) {
    throw new Error("Name and phone are required.");
  }

  await prisma.lead.create({
    data: {
      name,
      phone,
      email: input.email?.trim() || null,
      message: input.message?.trim() || null,
      source: input.source,
      packageSlug: input.packageSlug ?? null,
    },
  });

  revalidateLeadPaths();
}

export async function createLeadManual(formData: FormData) {
  const session = await getSession();
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();

  if (!name || !phone) {
    throw new Error("Name and phone are required.");
  }

  const lead = await prisma.lead.create({
    data: {
      name,
      phone,
      email: String(formData.get("email") ?? "").trim() || null,
      message: String(formData.get("message") ?? "").trim() || null,
      source: "manual-entry",
      packageSlug: String(formData.get("packageSlug") ?? "").trim() || null,
    },
  });

  await logActivity({
    userId: session?.userId,
    action: "lead.created",
    detail: `${session?.name ?? "Someone"} added a lead for ${lead.name}`,
  });

  revalidateLeadPaths();
  redirect("/admin/leads");
}

export async function changeLeadStatus(id: string, status: LeadStatus) {
  const session = await getSession();
  const lead = await prisma.lead.update({ where: { id }, data: { status } });

  await logActivity({
    userId: session?.userId,
    action: "lead.status_changed",
    detail: `${session?.name ?? "Someone"} marked ${lead.name} as ${status.toLowerCase()}`,
  });

  revalidateLeadPaths(id);
}

export async function assignLead(id: string, assignedToId: string | null) {
  const session = await getSession();
  const lead = await prisma.lead.update({ where: { id }, data: { assignedToId } });

  let detail = `${session?.name ?? "Someone"} unassigned ${lead.name}`;
  if (assignedToId) {
    const assignee = await prisma.user.findUnique({ where: { id: assignedToId } });
    detail = `${session?.name ?? "Someone"} assigned ${lead.name} to ${assignee?.name ?? "a teammate"}`;
  }

  await logActivity({ userId: session?.userId, action: "lead.assigned", detail });
  revalidateLeadPaths(id);
}

export async function setFollowUpDate(id: string, formData: FormData) {
  const date = String(formData.get("followUpDate") ?? "").trim();
  await prisma.lead.update({
    where: { id },
    data: { followUpDate: date ? new Date(date) : null },
  });
  revalidateLeadPaths(id);
}

export async function setLeadCampaign(id: string, campaignId: string | null) {
  const session = await getSession();
  await prisma.lead.update({ where: { id }, data: { campaignId } });

  await logActivity({
    userId: session?.userId,
    action: "lead.campaign_set",
    detail: `${session?.name ?? "Someone"} ${campaignId ? "tagged" : "untagged"} a lead's campaign`,
  });

  revalidateLeadPaths(id);
  revalidatePath("/admin/campaigns");
}

export async function addLeadNote(id: string, formData: FormData) {
  const session = await getSession();
  const text = String(formData.get("text") ?? "").trim();
  if (!text) return;

  await prisma.leadNote.create({
    data: { leadId: id, text, authorId: session?.userId ?? null },
  });

  revalidateLeadPaths(id);
}

export async function deleteLead(id: string) {
  const session = await getSession();
  const lead = await prisma.lead.delete({ where: { id } });

  await logActivity({
    userId: session?.userId,
    action: "lead.deleted",
    detail: `${session?.name ?? "Someone"} deleted lead ${lead.name}`,
  });

  revalidateLeadPaths();
  redirect("/admin/leads");
}
