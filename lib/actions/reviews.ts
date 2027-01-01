"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { logActivity } from "@/lib/db/activity";
import { getSession } from "@/lib/session";

function revalidateReviewPaths(id?: string) {
  revalidatePath("/admin/reviews");
  if (id) revalidatePath(`/admin/reviews/${id}`);
  revalidatePath("/reviews");
  revalidatePath("/");
}

export async function createReview(formData: FormData) {
  const session = await getSession();
  const name = String(formData.get("name") ?? "").trim();
  const text = String(formData.get("text") ?? "").trim();
  const destination = String(formData.get("destination") ?? "").trim();
  const tripDate = String(formData.get("tripDate") ?? "").trim();
  const rating = Number(formData.get("rating") ?? 5);

  if (!name || !text || !destination || !tripDate) {
    throw new Error("Name, text, destination and trip date are required.");
  }

  const review = await prisma.review.create({
    data: {
      name,
      text,
      destination,
      tripDate,
      rating: Math.min(5, Math.max(1, rating)),
      verified: formData.get("verified") === "on",
      isVideo: formData.get("isVideo") === "on",
      isPublished: formData.get("isPublished") !== "off",
      avatarSeed: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    },
  });

  await logActivity({
    userId: session?.userId,
    action: "review.created",
    detail: `${session?.name ?? "Someone"} added a review from ${review.name}`,
  });

  revalidateReviewPaths();
  redirect("/admin/reviews");
}

export async function updateReview(id: string, formData: FormData) {
  const session = await getSession();
  const review = await prisma.review.update({
    where: { id },
    data: {
      name: String(formData.get("name") ?? "").trim(),
      text: String(formData.get("text") ?? "").trim(),
      destination: String(formData.get("destination") ?? "").trim(),
      tripDate: String(formData.get("tripDate") ?? "").trim(),
      rating: Math.min(5, Math.max(1, Number(formData.get("rating") ?? 5))),
      verified: formData.get("verified") === "on",
      isVideo: formData.get("isVideo") === "on",
      isPublished: formData.get("isPublished") === "on",
    },
  });

  await logActivity({
    userId: session?.userId,
    action: "review.updated",
    detail: `${session?.name ?? "Someone"} updated the review from ${review.name}`,
  });

  revalidateReviewPaths(id);
  redirect("/admin/reviews");
}

export async function togglePublishReview(id: string, isPublished: boolean) {
  const session = await getSession();
  const review = await prisma.review.update({ where: { id }, data: { isPublished } });

  await logActivity({
    userId: session?.userId,
    action: "review.publish_toggled",
    detail: `${session?.name ?? "Someone"} ${isPublished ? "published" : "hid"} the review from ${review.name}`,
  });

  revalidateReviewPaths(id);
}

export async function deleteReview(id: string) {
  const session = await getSession();
  const review = await prisma.review.delete({ where: { id } });

  await logActivity({
    userId: session?.userId,
    action: "review.deleted",
    detail: `${session?.name ?? "Someone"} deleted the review from ${review.name}`,
  });

  revalidateReviewPaths();
}
