import type { Metadata } from "next";
import Image from "next/image";
import { Trash2, Upload } from "lucide-react";
import { getGalleryImages } from "@/lib/db/gallery";
import { uploadGalleryImage, updateGallerySortOrder, deleteGalleryImage } from "@/lib/actions/gallery";
import { ActionButton } from "@/components/admin/action-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ImageUpload } from "@/components/admin/image-upload";

import { SubmitButton } from "@/components/admin/submit-button";

export const metadata: Metadata = { title: "Gallery" };
export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const images = await getGalleryImages();

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">Gallery</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Photos shown in the homepage &ldquo;Real Trips, Real Moments&rdquo; section, in sort-order.
      </p>

      <form
        action={uploadGalleryImage}
        className="mt-6 flex max-w-lg flex-wrap items-end gap-3 rounded-2xl border border-border bg-white p-5 shadow-sm"
      >
        <div className="flex flex-1 flex-col gap-1.5">
          <Label>Photo</Label>
          <ImageUpload kind="gallery" name="imageUrl" />
        </div>
        <div className="flex flex-1 flex-col gap-1.5">
          <Label htmlFor="caption">Caption (optional)</Label>
          <Input id="caption" name="caption" />
        </div>
        <SubmitButton size="sm" className="bg-navy text-white hover:bg-navy-light">
          <Upload className="size-3.5" />
          Add to gallery
        </SubmitButton>
      </form>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {images.length === 0 && <p className="text-sm text-muted-foreground">No gallery images yet.</p>}
        {images.map((image) => (
          <div key={image.id} className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
            <div className="relative aspect-square">
              <Image src={image.imageUrl} alt={image.caption ?? "Gallery image"} fill className="object-cover" />
            </div>
            <div className="flex flex-col gap-2 p-3">
              {image.caption && <p className="truncate text-xs text-muted-foreground">{image.caption}</p>}
              <form action={updateGallerySortOrder.bind(null, image.id)} className="flex items-center gap-2">
                <Input name="sortOrder" type="number" defaultValue={image.sortOrder} className="h-8 text-xs" />
                <SubmitButton size="sm" variant="outline" className="shrink-0">
                  Save order
                </SubmitButton>
              </form>
              <ActionButton
                action={deleteGalleryImage.bind(null, image.id)}
                variant="destructive"
                confirmMessage="Delete this gallery image?"
              >
                <Trash2 className="size-3.5" />
                Delete
              </ActionButton>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
