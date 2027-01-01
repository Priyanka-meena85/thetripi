"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { parseInput, emailField } from "@/lib/validation";

const newsletterSchema = z.object({ email: emailField() });

export async function subscribeToNewsletter(input: { email: string }): Promise<{ ok: boolean }> {
  const { email } = parseInput(newsletterSchema, input);

  await prisma.newsletterSubscriber.upsert({
    where: { email },
    update: {},
    create: { email },
  });

  revalidatePath("/admin/newsletter");
  return { ok: true };
}

export async function deleteNewsletterSubscriber(id: string) {
  await prisma.newsletterSubscriber.delete({ where: { id } });
  revalidatePath("/admin/newsletter");
}
