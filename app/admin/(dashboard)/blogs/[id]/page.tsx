import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { updateBlog } from "@/lib/actions/blogs";
import { BlogForm } from "@/components/admin/blog-form";
import { getAllCategories } from "@/lib/db/categories";


export const metadata: Metadata = { title: "Blog" };
export const dynamic = "force-dynamic";

export default async function EditBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [blog, categories] = await Promise.all([
    prisma.blog.findUnique({ where: { id } }),
    getAllCategories(),
  ]);

  if (!blog) notFound();

  const updateBlogWithId = updateBlog.bind(null, id);

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">Edit blog</h1>
      <p className="mt-1 text-sm text-muted-foreground">{blog.title}</p>
      <BlogForm
        action={updateBlogWithId}
        submitLabel="Save changes"
        categories={categories}
        defaultValues={{
          slug: blog.slug,
          title: blog.title,
          excerpt: blog.excerpt,
          category: blog.category,
          author: blog.author,
          image: blog.image,
          date: blog.date,
          readTime: blog.readTime,
          tags: JSON.parse(blog.tags),
          content: blog.content,
        }}
      />
    </div>
  );
}
