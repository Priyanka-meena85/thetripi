"use server";

import { oneOf } from "@/lib/validation";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { logActivity } from "@/lib/db/activity";
import { getSession, requireOwner, requireStaff } from "@/lib/session";
import { assertWithinRateLimit } from "@/lib/rate-limit";
import type { LeadStatus } from "@/lib/leads";
import { LEAD_STATUSES } from "@/lib/leads";
import { parseForm, parseInput, requiredText, optionalText, phoneField, optionalEmailField } from "@/lib/validation";

// Public form: cap every field so anonymous visitors can't store unbounded text.
const capped = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Keep this under ${max} characters`)
    .optional()
    .transform((v) => (v ? v : undefined));

const leadPublicSchema = z.object({
  name: requiredText("Name").max(120, "Name is too long"),
  phone: phoneField().max(20, "Phone is too long"),
  email: optionalEmailField(),
  message: capped(2000),
  source: requiredText("Source").max(120),
  packageSlug: capped(160),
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
  /** Hidden spam-trap field: people never see it, so any value means a bot. */
  website?: string;
}) {
  await assertWithinRateLimit("lead", 5, 10 * 60 * 1000); // 5 enquiries / 10 min / IP
  if (input.website?.trim()) return; // pretend success so the bot moves on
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
  await requireStaff();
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
  await requireStaff();
  status = oneOf(LEAD_STATUSES, status, "Status");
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
  await requireStaff();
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
  await requireStaff();
  const date = String(formData.get("followUpDate") ?? "").trim();
  await prisma.lead.update({
    where: { id },
    data: { followUpDate: date ? new Date(date) : null },
  });
  revalidateLeadPaths(id);
}

export async function setLeadCampaign(id: string, campaignId: string | null) {
  await requireStaff();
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
  await requireStaff();
  const session = await getSession();
  const text = String(formData.get("text") ?? "").trim();
  if (!text) return;

  await prisma.leadNote.create({
    data: { leadId: id, text, authorId: session?.userId ?? null },
  });

  revalidateLeadPaths(id);
}

export async function deleteLead(id: string) {
  await requireStaff();
  const session = await getSession();
  if (!(await requireOwner())) throw new Error("Only the owner can delete a lead.");
  const lead = await prisma.lead.delete({ where: { id } });

  await logActivity({
    userId: session?.userId,
    action: "lead.deleted",
    detail: `${session?.name ?? "Someone"} deleted lead ${lead.name}`,
  });

  revalidateLeadPaths();
  redirect("/admin/leads");
}
