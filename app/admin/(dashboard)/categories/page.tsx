import type { Metadata } from "next";
import { createCategory, deleteCategory } from "@/lib/actions/categories";
import { getCategoriesWithPostCounts } from "@/lib/db/categories";
import { DeleteButton } from "@/components/admin/delete-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { Pencil } from "lucide-react";

import { SubmitButton } from "@/components/admin/submit-button";

export const metadata: Metadata = { title: "Blog categories" };
export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const categories = await getCategoriesWithPostCounts();

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">Categories</h1>
      <p className="mt-1 text-sm text-muted-foreground">Organise your blog posts into categories.</p>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr]">
        <div className="h-fit rounded-2xl border border-border bg-white p-5 shadow-sm">
          <h2 className="font-heading text-base font-semibold text-navy">Add New Category</h2>
          <form action={createCategory} className="mt-4 flex flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="name">Category name</Label>
              <Input id="name" name="name" required placeholder="e.g. Travel Tips" />
            </div>
            <SubmitButton className="w-fit bg-navy text-white hover:bg-navy-light">
              Save
            </SubmitButton>
          </form>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Category Name</th>
                <th className="px-4 py-3 font-medium">Posts</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {categories.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-4 py-8 text-center text-muted-foreground">
                    No categories yet. Add your first one.
                  </td>
                </tr>
              )}
              {categories.map((c) => (
                <tr key={c.id}>
                  <td className="px-4 py-3 font-medium text-foreground">{c.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.postCount}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/admin/categories/${c.id}`}
                        className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-brand-blue transition-colors hover:bg-brand-blue/10"
                      >
                        <Pencil className="size-4" />
                        Edit
                      </Link>
                      <DeleteButton action={deleteCategory.bind(null, c.id)} label="category" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
