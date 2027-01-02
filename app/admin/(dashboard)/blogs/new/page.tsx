import type { Metadata } from "next";
import { createBlog } from "@/lib/actions/blogs";
import { BlogForm } from "@/components/admin/blog-form";
import { getAllCategories } from "@/lib/db/categories";


export const metadata: Metadata = { title: "New blog" };
export const dynamic = "force-dynamic";

export default async function NewBlogPage() {
  const categories = await getAllCategories();

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">New blog</h1>
      <p className="mt-1 text-sm text-muted-foreground">Publish a new article to the blog section.</p>
      <BlogForm action={createBlog} submitLabel="Publish blog" categories={categories} />
    </div>
  );
}
