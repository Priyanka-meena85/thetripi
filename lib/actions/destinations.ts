"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { logActivity } from "@/lib/db/activity";
import { getSession, requireOwner, requireStaff } from "@/lib/session";
import { isAllowedImageRef } from "@/lib/cloudinary";
import { parseForm, requiredText } from "@/lib/validation";

function revalidateDestinationPaths(slug?: string) {
  revalidatePath("/admin/destinations");
  revalidatePath("/destinations");
  if (slug) revalidatePath(`/destinations/${slug}`);
  revalidatePath("/");
}

/** Empty form fields mean "not provided yet", stored as null rather than 0 or "". */
function blankToNull<T extends z.ZodTypeAny>(schema: T) {
  return z.preprocess((v) => (typeof v === "string" && v.trim() === "" ? null : v), schema);
}

const destinationSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers and hyphens"),
  name: requiredText("Name"),
  region: z.enum(["india", "international"]),
  country: requiredText("Country"),
  image: blankToNull(
    z.string().trim().refine(isAllowedImageRef, "Image must be uploaded here").nullable(),
  ),
  startingPrice: blankToNull(z.coerce.number().positive("Starting price must be more than 0").nullable()),
  tagline: requiredText("Tagline"),
  overview: requiredText("Overview"),
  bestTimeToVisit: blankToNull(z.string().trim().nullable()),
});

export async function createDestination(formData: FormData) {
  await requireStaff();
  const session = await getSession();
  const data = parseForm(destinationSchema, formData);
  const count = await prisma.destination.count();

  const existing = await prisma.destination.findUnique({ where: { slug: data.slug } });
  if (existing) throw new Error("slug: A destination with this slug already exists");

  const destination = await prisma.destination.create({
    data: { ...data, startingPrice: data.startingPrice === null ? null : Math.round(data.startingPrice), sortOrder: count },
  });

  await logActivity({
    userId: session?.userId,
    action: "destination.created",
    detail: `${session?.name ?? "Someone"} added the destination ${destination.name}`,
  });

  revalidateDestinationPaths(destination.slug);
  redirect("/admin/destinations?saved=1");
}

export async function updateDestination(id: string, formData: FormData) {
  await requireStaff();
  const session = await getSession();
  const data = parseForm(destinationSchema, formData);

  const existing = await prisma.destination.findFirst({
    where: { slug: data.slug, NOT: { id } },
  });
  if (existing) throw new Error("slug: A destination with this slug already exists");

  const destination = await prisma.destination.update({
    where: { id },
    data: { ...data, startingPrice: data.startingPrice === null ? null : Math.round(data.startingPrice) },
  });

  await logActivity({
    userId: session?.userId,
    action: "destination.updated",
    detail: `${session?.name ?? "Someone"} updated the destination ${destination.name}`,
  });

  revalidateDestinationPaths(destination.slug);
  redirect("/admin/destinations?saved=1");
}

export async function deleteDestination(id: string) {
  await requireStaff();
  const session = await getSession();
  if (!(await requireOwner())) throw new Error("Only the owner can delete a destination.");
  const destination = await prisma.destination.delete({ where: { id } });

  await logActivity({
    userId: session?.userId,
    action: "destination.deleted",
    detail: `${session?.name ?? "Someone"} deleted the destination ${destination.name}`,
  });

  revalidateDestinationPaths();
}
