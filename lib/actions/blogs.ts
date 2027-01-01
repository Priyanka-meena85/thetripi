"use server";

import { requireStaff } from "@/lib/session";
import { sanitizeBlogHtml } from "@/lib/sanitize";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { saveUploadedImage } from "@/lib/uploads";
import { parseInput, requiredText } from "@/lib/validation";

const blogDataSchema = z.object({
  slug: requiredText("Slug").regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers and hyphens"),
  title: requiredText("Title"),
  image: requiredText("Cover image"),
});

async function parseBlogForm(formData: FormData) {
  const tags = String(formData.get("tags") ?? "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const imageFile = formData.get("imageFile");
  const existingImage = String(formData.get("existingImage") ?? "").trim();
  const image =
    imageFile instanceof File && imageFile.size > 0
      ? await saveUploadedImage(imageFile)
      : existingImage;

  return {
    slug: String(formData.get("slug") ?? "").trim(),
    title: String(formData.get("title") ?? "").trim(),
    excerpt: String(formData.get("excerpt") ?? "").trim(),
    category: String(formData.get("category") ?? "Blog").trim() || "Blog",
    author: String(formData.get("author") ?? "Admin").trim() || "Admin",
    image,
    date: String(formData.get("date") ?? "").trim(),
    readTime: String(formData.get("readTime") ?? "").trim(),
    tags: JSON.stringify(tags),
    content: sanitizeBlogHtml(String(formData.get("content") ?? "").trim()),
  };
}

function revalidateBlogPaths(slug?: string) {
  revalidatePath("/admin");
  revalidatePath("/admin/blogs");
  revalidatePath("/admin/categories");
  revalidatePath("/blogs");
  revalidatePath("/");
  if (slug) revalidatePath(`/blogs/${slug}`);
}

export async function createBlog(formData: FormData) {
  await requireStaff();
  const data = await parseBlogForm(formData);
  parseInput(blogDataSchema, data);

  await prisma.blog.create({ data });
  revalidateBlogPaths(data.slug);
  redirect("/admin/blogs");
}

export async function updateBlog(id: string, formData: FormData) {
  await requireStaff();
  const data = await parseBlogForm(formData);
  parseInput(blogDataSchema, data);

  await prisma.blog.update({ where: { id }, data });
  revalidateBlogPaths(data.slug);
  redirect("/admin/blogs");
}

export async function deleteBlog(id: string) {
  await requireStaff();
  const blog = await prisma.blog.delete({ where: { id } });
  revalidateBlogPaths(blog.slug);
}
