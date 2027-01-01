"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { logActivity } from "@/lib/db/activity";
import { requireOwner, requireStaff } from "@/lib/session";
import { parseForm, optionalText, optionalEmailField, optionalPhoneField } from "@/lib/validation";

const settingsSchema = z.object({
  siteName: optionalText(),
  phone: optionalPhoneField(),
  whatsapp: optionalPhoneField("WhatsApp number"),
  email: optionalEmailField(),
  address: optionalText(),
  instagram: optionalText(),
  facebook: optionalText(),
  mapEmbedUrl: optionalText(),
});

export async function updateSettings(formData: FormData) {
  await requireStaff();
  const session = await requireOwner();
  if (!session) throw new Error("Only the owner can change business settings.");

  const data = parseForm(settingsSchema, formData);
  const values = {
    siteName: data.siteName ?? "",
    phone: data.phone ?? "",
    whatsapp: data.whatsapp ?? "",
    email: data.email ?? "",
    address: data.address ?? "",
    instagram: data.instagram ?? "",
    facebook: data.facebook ?? "",
    mapEmbedUrl: data.mapEmbedUrl ?? "",
  };

  await prisma.settings.upsert({
    where: { id: 1 },
    update: values,
    create: { id: 1, ...values },
  });

  await logActivity({
    userId: session.userId,
    action: "settings.updated",
    detail: `${session.name} updated business settings`,
  });

  revalidatePath("/admin/settings");
  revalidatePath("/");
}
