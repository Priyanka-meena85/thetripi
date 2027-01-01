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

export async function updateFaqSortOrder(id: string, formData: FormData) {
  await requireStaff();
  const session = await getSession();
  const sortOrder = Number(formData.get("sortOrder") ?? 0);
  await prisma.faq.update({ where: { id }, data: { sortOrder } });

  await logActivity({
    userId: session?.userId,
    action: "faq.reordered",
    detail: `${session?.name ?? "Someone"} changed an FAQ's sort order`,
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
