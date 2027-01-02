"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { logActivity } from "@/lib/db/activity";
import { getSession, requireStaff } from "@/lib/session";
import { destroyImage, isOurImageUrl } from "@/lib/cloudinary";

function revalidateGalleryPaths() {
  revalidatePath("/admin/gallery");
  revalidatePath("/");
}

export async function uploadGalleryImage(formData: FormData) {
  await requireStaff();
  const session = await getSession();
  // The browser uploads straight to Cloudinary (components/admin/image-upload.tsx) and sends
  // back only the URL; accept nothing but our own Cloudinary uploads.
  const imageUrl = String(formData.get("imageUrl") ?? "").trim();
  if (!isOurImageUrl(imageUrl)) {
    throw new Error("Upload a photo first.");
  }
  const caption = String(formData.get("caption") ?? "").trim() || null;
  const count = await prisma.galleryImage.count();

  await prisma.galleryImage.create({ data: { imageUrl, caption, sortOrder: count } });

  await logActivity({
    userId: session?.userId,
    action: "gallery.uploaded",
    detail: `${session?.name ?? "Someone"} uploaded a gallery image`,
  });

  revalidateGalleryPaths();
}

export async function updateGallerySortOrder(id: string, formData: FormData) {
  await requireStaff();
  const session = await getSession();
  const sortOrder = Number(formData.get("sortOrder") ?? 0);
  await prisma.galleryImage.update({ where: { id }, data: { sortOrder } });

  await logActivity({
    userId: session?.userId,
    action: "gallery.reordered",
    detail: `${session?.name ?? "Someone"} changed a gallery image's sort order`,
  });

  revalidateGalleryPaths();
}

export async function deleteGalleryImage(id: string) {
  await requireStaff();
  const session = await getSession();
  const image = await prisma.galleryImage.delete({ where: { id } });
  await destroyImage(image.imageUrl);

  await logActivity({
    userId: session?.userId,
    action: "gallery.deleted",
    detail: `${session?.name ?? "Someone"} deleted a gallery image`,
  });

  revalidateGalleryPaths();
}
