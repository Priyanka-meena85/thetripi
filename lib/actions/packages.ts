"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";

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
  const data = parsePackageForm(formData);

  if (!data.slug || !data.title) {
    throw new Error("Slug and title are required.");
  }

  await prisma.package.create({ data });
  revalidatePackagePaths(data.slug);
  redirect("/admin/packages");
}

export async function updatePackage(id: string, formData: FormData) {
  const data = parsePackageForm(formData);

  if (!data.slug || !data.title) {
    throw new Error("Slug and title are required.");
  }

  await prisma.package.update({ where: { id }, data });
  revalidatePackagePaths(data.slug);
  redirect("/admin/packages");
}

export async function deletePackage(id: string) {
  const pkg = await prisma.package.delete({ where: { id } });
  revalidatePackagePaths(pkg.slug);
}
