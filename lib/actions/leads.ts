"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { logActivity } from "@/lib/db/activity";
import { getSession } from "@/lib/session";
import type { LeadStatus } from "@/lib/leads";
import { parseForm, parseInput, requiredText, optionalText, phoneField, optionalEmailField } from "@/lib/validation";

const leadPublicSchema = z.object({
  name: requiredText("Name"),
  phone: phoneField(),
  email: optionalEmailField(),
  message: optionalText(),
  source: requiredText("Source"),
  packageSlug: optionalText(),
});

const leadManualSchema = z.object({
  name: requiredText("Name"),
  phone: phoneField(),
  email: optionalEmailField(),
  message: optionalText(),
  packageSlug: optionalText(),
});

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
  const data = parseInput(leadPublicSchema, input);

  await prisma.lead.create({
    data: {
      name: data.name,
      phone: data.phone,
      email: data.email ?? null,
      message: data.message ?? null,
      source: data.source,
      packageSlug: data.packageSlug ?? null,
    },
  });

  revalidateLeadPaths();
}

export async function createLeadManual(formData: FormData) {
  const session = await getSession();
  const data = parseForm(leadManualSchema, formData);

  const lead = await prisma.lead.create({
    data: {
      name: data.name,
      phone: data.phone,
      email: data.email ?? null,
      message: data.message ?? null,
      source: "manual-entry",
      packageSlug: data.packageSlug ?? null,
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
