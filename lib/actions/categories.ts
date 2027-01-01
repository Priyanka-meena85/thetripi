"use server";

import { requireStaff } from "@/lib/session";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { parseForm, requiredText } from "@/lib/validation";

const categorySchema = z.object({ name: requiredText("Category name") });

export async function createCategory(formData: FormData) {
  await requireStaff();
  const { name } = parseForm(categorySchema, formData);

  await prisma.category.create({ data: { name } });
  revalidatePath("/admin/categories");
  revalidatePath("/admin/blogs/new");
}

export async function renameCategory(id: string, formData: FormData) {
  await requireStaff();
  const { name } = parseForm(categorySchema, formData);

  const existing = await prisma.category.findUnique({ where: { id } });
  if (!existing) throw new Error("Category not found.");

  await prisma.$transaction([
    prisma.category.update({ where: { id }, data: { name } }),
    prisma.blog.updateMany({ where: { category: existing.name }, data: { category: name } }),
  ]);

  revalidatePath("/admin/categories");
  revalidatePath("/admin/blogs");
  redirect("/admin/categories");
}

export async function deleteCategory(id: string) {
  await requireStaff();
  await prisma.category.delete({ where: { id } });
  revalidatePath("/admin/categories");
}
