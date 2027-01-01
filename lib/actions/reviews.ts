"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { logActivity } from "@/lib/db/activity";
import { getSession, requireStaff } from "@/lib/session";
import { parseForm, requiredText } from "@/lib/validation";

function revalidateReviewPaths(id?: string) {
  revalidatePath("/admin/reviews");
  if (id) revalidatePath(`/admin/reviews/${id}`);
  revalidatePath("/reviews");
  revalidatePath("/");
}

const reviewSchema = z.object({
  name: requiredText("Name"),
  text: requiredText("Review text"),
  destination: requiredText("Destination"),
  tripDate: requiredText("Trip date"),
  rating: z.coerce.number().min(1).max(5).default(5),
});

export async function createReview(formData: FormData) {
  await requireStaff();
  const session = await getSession();
  const data = parseForm(reviewSchema, formData);

  const review = await prisma.review.create({
    data: {
      name: data.name,
      text: data.text,
      destination: data.destination,
      tripDate: data.tripDate,
      rating: data.rating,
      verified: formData.get("verified") === "on",
      isVideo: formData.get("isVideo") === "on",
      isPublished: formData.get("isPublished") !== "off",
      avatarSeed: data.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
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
  await requireStaff();
  const session = await getSession();
  const data = parseForm(reviewSchema, formData);
  const review = await prisma.review.update({
    where: { id },
    data: {
      name: data.name,
      text: data.text,
      destination: data.destination,
      tripDate: data.tripDate,
      rating: data.rating,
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
  await requireStaff();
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
  await requireStaff();
  const session = await getSession();
  const review = await prisma.review.delete({ where: { id } });

  await logActivity({
    userId: session?.userId,
    action: "review.deleted",
    detail: `${session?.name ?? "Someone"} deleted the review from ${review.name}`,
  });

  revalidateReviewPaths();
}
