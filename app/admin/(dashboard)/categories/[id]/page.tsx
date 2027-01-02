import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { renameCategory } from "@/lib/actions/categories";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

import { SubmitButton } from "@/components/admin/submit-button";

export const metadata: Metadata = { title: "Category" };
export const dynamic = "force-dynamic";

export default async function EditCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const category = await prisma.category.findUnique({ where: { id } });

  if (!category) notFound();

  const renameCategoryWithId = renameCategory.bind(null, id);

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">Edit category</h1>
      <div className="mt-6 max-w-sm rounded-2xl border border-border bg-white p-5 shadow-sm">
        <form action={renameCategoryWithId} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="name">Category name</Label>
            <Input id="name" name="name" required defaultValue={category.name} />
          </div>
          <div className="mt-2 flex items-center gap-3">
            <SubmitButton className="bg-navy text-white hover:bg-navy-light">
              Save changes
            </SubmitButton>
            <Link href="/admin/categories" className="text-sm font-medium text-muted-foreground hover:text-navy">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
