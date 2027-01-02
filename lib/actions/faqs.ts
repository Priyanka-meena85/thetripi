"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { logActivity } from "@/lib/db/activity";
import { getSession, requireStaff } from "@/lib/session";
import { parseForm, requiredText, optionalText } from "@/lib/validation";

function revalidateFaqPaths() {
  revalidatePath("/admin/faqs");
  revalidatePath("/faq");
  revalidatePath("/");
}

const faqSchema = z.object({
  question: requiredText("Question"),
  answer: requiredText("Answer"),
  category: optionalText(),
});

export async function createFaq(formData: FormData) {
  await requireStaff();
  const session = await getSession();
  const data = parseForm(faqSchema, formData);
  const count = await prisma.faq.count();

  await prisma.faq.create({
    data: { question: data.question, answer: data.answer, category: data.category || null, sortOrder: count },
  });

  await logActivity({
    userId: session?.userId,
    action: "faq.created",
    detail: `${session?.name ?? "Someone"} added an FAQ`,
  });

  revalidateFaqPaths();
}

const faqUpdateSchema = faqSchema.extend({
  sortOrder: z.coerce.number().int("Order must be a whole number").min(0, "Order cannot be negative"),
});

export async function updateFaq(id: string, formData: FormData) {
  await requireStaff();
  const session = await getSession();
  const data = parseForm(faqUpdateSchema, formData);
  await prisma.faq.update({
    where: { id },
    data: { question: data.question, answer: data.answer, category: data.category || null, sortOrder: data.sortOrder },
  });

  await logActivity({
    userId: session?.userId,
    action: "faq.updated",
    detail: `${session?.name ?? "Someone"} edited an FAQ`,
  });

  revalidateFaqPaths();
}

export async function deleteFaq(id: string) {
  await requireStaff();
  const session = await getSession();
  await prisma.faq.delete({ where: { id } });

  await logActivity({
    userId: session?.userId,
    action: "faq.deleted",
    detail: `${session?.name ?? "Someone"} deleted an FAQ`,
  });

  revalidateFaqPaths();
}
