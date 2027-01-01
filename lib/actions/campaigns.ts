"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { logActivity } from "@/lib/db/activity";
import { getSession, requireStaff } from "@/lib/session";
import { parseForm, requiredText, optionalText } from "@/lib/validation";

function revalidateCampaignPaths(id?: string) {
  revalidatePath("/admin");
  revalidatePath("/admin/campaigns");
  if (id) revalidatePath(`/admin/campaigns/${id}`);
}

const createCampaignSchema = z.object({
  name: requiredText("Name"),
  channel: requiredText("Channel"),
  startDate: optionalText(),
  endDate: optionalText(),
  notes: optionalText(),
});

export async function createCampaign(formData: FormData) {
  await requireStaff();
  const session = await getSession();
  const data = parseForm(createCampaignSchema, formData);

  const campaign = await prisma.campaign.create({
    data: {
      name: data.name,
      channel: data.channel,
      startDate: data.startDate ? new Date(data.startDate) : null,
      endDate: data.endDate ? new Date(data.endDate) : null,
      notes: data.notes ?? null,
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
  await requireStaff();
  const session = await getSession();
  const campaign = await prisma.campaign.delete({ where: { id } });

  await logActivity({
    userId: session?.userId,
    action: "campaign.deleted",
    detail: `${session?.name ?? "Someone"} deleted campaign ${campaign.name}`,
  });

  revalidateCampaignPaths();
}
