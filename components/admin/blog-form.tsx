import Image from "next/image";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { RichTextEditor } from "@/components/admin/rich-text-editor";

export type BlogFormValues = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  image: string;
  date: string;
  readTime: string;
  tags: string[];
  content: string;
};

export function BlogForm({
  action,
  defaultValues,
  submitLabel,
  categories,
}: {
  action: (formData: FormData) => void;
  defaultValues?: BlogFormValues;
  submitLabel: string;
  categories: { id: string; name: string }[];
}) {
  return (
    <form action={action} className="mt-6 flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="slug">URL (slug)</Label>
        <Input id="slug" name="slug" required placeholder="my-blog-post" defaultValue={defaultValues?.slug} />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="title">Title (Heading)</Label>
        <Input id="title" name="title" required defaultValue={defaultValues?.title} />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="excerpt">Meta Description</Label>
        <Textarea id="excerpt" name="excerpt" rows={2} required defaultValue={defaultValues?.excerpt} />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="category">Category</Label>
          <div className="flex items-center gap-2">
            <select
              id="category"
              name="category"
              defaultValue={defaultValues?.category ?? categories[0]?.name ?? "Blog"}
              className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              {categories.length === 0 && <option value="Blog">Blog</option>}
              {categories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
            <Link href="/admin/categories" className="shrink-0 text-xs font-medium text-brand-blue hover:underline">
              Manage
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="author">Author name</Label>
          <Input id="author" name="author" required defaultValue={defaultValues?.author ?? "Admin"} />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="imageFile">Upload Image</Label>
        <input
          id="imageFile"
          name="imageFile"
          type="file"
          accept="image/jpeg,image/png,image/gif,image/webp"
          className="flex h-9 w-full rounded-md border border-input bg-transparent text-sm shadow-xs file:mr-3 file:h-full file:border-0 file:border-r file:border-input file:bg-muted file:px-3 file:text-sm file:font-medium"
        />
        <p className="text-xs text-muted-foreground">jpg, jpeg, png, gif or webp.</p>
        {defaultValues?.image && (
          <div className="mt-1 flex items-center gap-2">
            <div className="relative size-14 overflow-hidden rounded-lg ring-1 ring-border">
              <Image src={defaultValues.image} alt="Current cover" fill className="object-cover" />
            </div>
            <span className="text-xs text-muted-foreground">Current image — choose a file above to replace it.</span>
          </div>
        )}
        <input type="hidden" name="existingImage" value={defaultValues?.image ?? ""} />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="date">Date</Label>
          <Input id="date" name="date" placeholder="2027-01-15" required defaultValue={defaultValues?.date} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="readTime">Reading Time</Label>
          <Input id="readTime" name="readTime" placeholder="6 min read" required defaultValue={defaultValues?.readTime} />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="tags">Meta Keywords (comma separated)</Label>
        <Input id="tags" name="tags" placeholder="Himalayas, Trekking" defaultValue={defaultValues?.tags.join(", ")} />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label>Content</Label>
        <RichTextEditor name="content" initialHTML={defaultValues?.content ?? ""} />
      </div>

      <div className="mt-2 flex items-center gap-3">
        <Button type="submit" className="bg-navy text-white hover:bg-navy-light">
          {submitLabel}
        </Button>
        <Link href="/admin/blogs" className="text-sm font-medium text-muted-foreground hover:text-navy">
          Cancel
        </Link>
      </div>
    </form>
  );
}
