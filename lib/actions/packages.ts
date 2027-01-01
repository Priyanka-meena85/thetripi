"use server";

import { requireStaff } from "@/lib/session";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { parseInput, requiredText } from "@/lib/validation";

const packageDataSchema = z.object({
  slug: requiredText("Slug").regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers and hyphens"),
  title: requiredText("Title"),
  price: z.number().positive("Price must be greater than zero"),
  nights: z.number().int().min(0, "Nights cannot be negative"),
  days: z.number().int().min(1, "Days must be at least 1"),
});

function lines(value: FormDataEntryValue | null) {
  return String(value ?? "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}

function parsePackageForm(formData: FormData) {
  const categories = formData.getAll("categories").map(String);

  let itinerary: { day: number; title: string; description: string }[] = [];
  try {
    itinerary = JSON.parse(String(formData.get("itineraryJson") ?? "[]"));
  } catch {
    itinerary = [];
  }

  const oldPriceRaw = String(formData.get("oldPrice") ?? "").trim();
  const seatsLeftRaw = String(formData.get("seatsLeft") ?? "").trim();
  const badgeRaw = String(formData.get("badge") ?? "").trim();
  const mapQueryRaw = String(formData.get("mapQuery") ?? "").trim();

  return {
    slug: String(formData.get("slug") ?? "").trim(),
    title: String(formData.get("title") ?? "").trim(),
    destinationSlug: String(formData.get("destinationSlug") ?? "").trim(),
    destinationName: String(formData.get("destinationName") ?? "").trim(),
    mapQuery: mapQueryRaw || null,
    region: String(formData.get("region") ?? "india").trim(),
    departureCity: String(formData.get("departureCity") ?? "").trim(),
    nights: Number(formData.get("nights") ?? 0),
    days: Number(formData.get("days") ?? 0),
    price: Number(formData.get("price") ?? 0),
    oldPrice: oldPriceRaw ? Number(oldPriceRaw) : null,
    rating: Number(formData.get("rating") ?? 4.5),
    reviewCount: Number(formData.get("reviewCount") ?? 0),
    seatsLeft: seatsLeftRaw ? Number(seatsLeftRaw) : null,
    categories: JSON.stringify(categories),
    badge: badgeRaw || null,
    image: String(formData.get("image") ?? "").trim(),
    gallery: JSON.stringify(lines(formData.get("gallery"))),
    startDates: JSON.stringify(lines(formData.get("startDates"))),
    overview: String(formData.get("overview") ?? "").trim(),
    itinerary: JSON.stringify(itinerary),
    inclusions: JSON.stringify(lines(formData.get("inclusions"))),
    exclusions: JSON.stringify(lines(formData.get("exclusions"))),
  };
}

function revalidatePackagePaths(slug?: string) {
  revalidatePath("/admin");
  revalidatePath("/admin/packages");
  revalidatePath("/packages");
  revalidatePath("/");
  if (slug) {
    revalidatePath(`/packages/${slug}`);
    revalidatePath(`/destinations/[slug]`, "page");
  }
}

export async function createPackage(formData: FormData) {
  await requireStaff();
  const data = parsePackageForm(formData);
  parseInput(packageDataSchema, data);

  await prisma.package.create({ data });
  revalidatePackagePaths(data.slug);
  redirect("/admin/packages");
}

export async function updatePackage(id: string, formData: FormData) {
  await requireStaff();
  const data = parsePackageForm(formData);
  parseInput(packageDataSchema, data);

  await prisma.package.update({ where: { id }, data });
  revalidatePackagePaths(data.slug);
  redirect("/admin/packages");
}

export async function deletePackage(id: string) {
  await requireStaff();
  const pkg = await prisma.package.delete({ where: { id } });
  revalidatePackagePaths(pkg.slug);
}
