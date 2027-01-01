"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";

export async function createCategory(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) throw new Error("Category name is required.");

  await prisma.category.create({ data: { name } });
  revalidatePath("/admin/categories");
  revalidatePath("/admin/blogs/new");
}

export async function renameCategory(id: string, formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) throw new Error("Category name is required.");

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
  await prisma.category.delete({ where: { id } });
  revalidatePath("/admin/categories");
}
