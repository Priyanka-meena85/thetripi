"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { logActivity } from "@/lib/db/activity";
import { requireOwner } from "@/lib/session";

export async function updateSettings(formData: FormData) {
  const session = await requireOwner();
  if (!session) throw new Error("Only the owner can change business settings.");

  await prisma.settings.upsert({
    where: { id: 1 },
    update: {
      siteName: String(formData.get("siteName") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      whatsapp: String(formData.get("whatsapp") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      address: String(formData.get("address") ?? "").trim(),
      instagram: String(formData.get("instagram") ?? "").trim(),
      facebook: String(formData.get("facebook") ?? "").trim(),
      mapEmbedUrl: String(formData.get("mapEmbedUrl") ?? "").trim(),
    },
    create: {
      id: 1,
      siteName: String(formData.get("siteName") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      whatsapp: String(formData.get("whatsapp") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      address: String(formData.get("address") ?? "").trim(),
      instagram: String(formData.get("instagram") ?? "").trim(),
      facebook: String(formData.get("facebook") ?? "").trim(),
      mapEmbedUrl: String(formData.get("mapEmbedUrl") ?? "").trim(),
    },
  });

  await logActivity({
    userId: session.userId,
    action: "settings.updated",
    detail: `${session.name} updated business settings`,
  });

  revalidatePath("/admin/settings");
  revalidatePath("/");
}
