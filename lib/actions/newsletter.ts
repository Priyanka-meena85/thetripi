"use server";

import { requireStaff } from "@/lib/session";
import { assertWithinRateLimit } from "@/lib/rate-limit";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { parseInput, emailField } from "@/lib/validation";

const newsletterSchema = z.object({ email: emailField() });

export async function subscribeToNewsletter(input: { email: string }): Promise<{ ok: boolean }> {
  await assertWithinRateLimit("newsletter", 5, 10 * 60 * 1000);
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
  await requireStaff();
  await prisma.newsletterSubscriber.delete({ where: { id } });
  revalidatePath("/admin/newsletter");
}
