"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { logActivity } from "@/lib/db/activity";
import { getSession } from "@/lib/session";

function revalidateCampaignPaths(id?: string) {
  revalidatePath("/admin");
  revalidatePath("/admin/campaigns");
  if (id) revalidatePath(`/admin/campaigns/${id}`);
}

export async function createCampaign(formData: FormData) {
  const session = await getSession();
  const name = String(formData.get("name") ?? "").trim();
  const channel = String(formData.get("channel") ?? "").trim();
  const startDateRaw = String(formData.get("startDate") ?? "").trim();
  const endDateRaw = String(formData.get("endDate") ?? "").trim();

  if (!name || !channel) {
    throw new Error("Name and channel are required.");
  }

  const campaign = await prisma.campaign.create({
    data: {
      name,
      channel,
      startDate: startDateRaw ? new Date(startDateRaw) : null,
      endDate: endDateRaw ? new Date(endDateRaw) : null,
      notes: String(formData.get("notes") ?? "").trim() || null,
    },
  });

  await logActivity({
    userId: session?.userId,
    action: "campaign.created",
    detail: `${session?.name ?? "Someone"} created campaign ${campaign.name}`,
  });

  revalidateCampaignPaths();
  redirect(`/admin/campaigns/${campaign.id}`);
}

export async function deleteCampaign(id: string) {
  const session = await getSession();
  const campaign = await prisma.campaign.delete({ where: { id } });

  await logActivity({
    userId: session?.userId,
    action: "campaign.deleted",
    detail: `${session?.name ?? "Someone"} deleted campaign ${campaign.name}`,
  });

  revalidateCampaignPaths();
}
