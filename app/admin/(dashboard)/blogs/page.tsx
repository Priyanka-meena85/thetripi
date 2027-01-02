import type { Metadata } from "next";
import Link from "next/link";
import { Plus, Pencil } from "lucide-react";
import { prisma } from "@/lib/db";
import { deleteBlog } from "@/lib/actions/blogs";
import { DeleteButton } from "@/components/admin/delete-button";


export const metadata: Metadata = { title: "Blogs" };
export const dynamic = "force-dynamic";

export default async function AdminBlogsPage() {
  const blogs = await prisma.blog.findMany({ orderBy: { updatedAt: "desc" } });

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy">Blogs</h1>
          <p className="mt-1 text-sm text-muted-foreground">{blogs.length} article{blogs.length === 1 ? "" : "s"}</p>
        </div>
        <Link
          href="/admin/blogs/new"
          className="flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
        >
          <Plus className="size-4" />
          New blog
        </Link>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Author</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {blogs.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">
                  No blogs yet. Create your first one.
                </td>
              </tr>
            )}
            {blogs.map((blog) => (
              <tr key={blog.id}>
                <td className="max-w-xs truncate px-4 py-3 font-medium text-foreground">{blog.title}</td>
                <td className="px-4 py-3 text-muted-foreground">{blog.category}</td>
                <td className="px-4 py-3 text-muted-foreground">{blog.author}</td>
                <td className="px-4 py-3 text-muted-foreground">{blog.date}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      href={`/admin/blogs/${blog.id}`}
                      className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-brand-blue transition-colors hover:bg-brand-blue/10"
                    >
                      <Pencil className="size-4" />
                      Edit
                    </Link>
                    <DeleteButton action={deleteBlog.bind(null, blog.id)} label="blog" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
