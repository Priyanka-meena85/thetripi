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
  price: z.number().positive("Price must be greater than zero").nullable(),
  nights: z.number().int().min(0, "Nights cannot be negative"),
  days: z.number().int().min(1, "Days must be at least 1").nullable(),
  rating: z.number().min(0).max(5, "Rating is out of 5").nullable(),
});

function lines(value: FormDataEntryValue | null) {
  return String(value ?? "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}

/** Blank → null, so missing client data stays missing instead of becoming 0. */
function optionalNumber(value: FormDataEntryValue | null) {
  const raw = String(value ?? "").trim();
  return raw ? Number(raw) : null;
}

function optionalText(value: FormDataEntryValue | null) {
  const raw = String(value ?? "").trim();
  return raw || null;
}

/** "Four Sharing | 12999" lines → [{ key: "Four Sharing", n: 12999 }]. Lines without a number are dropped. */
function pairs(value: FormDataEntryValue | null) {
  return lines(value).flatMap((line) => {
    const i = line.lastIndexOf("|");
    const key = line.slice(0, i).trim();
    const n = Number(line.slice(i + 1).replace(/[₹,\s]/g, ""));
    return i > 0 && key && Number.isFinite(n) ? [{ key, n }] : [];
  });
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
    days: optionalNumber(formData.get("days")),
    price: optionalNumber(formData.get("price")),
    oldPrice: oldPriceRaw ? Number(oldPriceRaw) : null,
    rating: optionalNumber(formData.get("rating")),
    reviewCount: Number(formData.get("reviewCount") ?? 0),
    seatsLeft: seatsLeftRaw ? Number(seatsLeftRaw) : null,
    categories: JSON.stringify(categories),
    badge: badgeRaw || null,
    image: optionalText(formData.get("image")),
    gallery: JSON.stringify(lines(formData.get("gallery"))),
    startDates: JSON.stringify(lines(formData.get("startDates"))),
    overview: optionalText(formData.get("overview")),
    itinerary: JSON.stringify(itinerary),
    inclusions: JSON.stringify(lines(formData.get("inclusions"))),
    exclusions: JSON.stringify(lines(formData.get("exclusions"))),
    stays: JSON.stringify(pairs(formData.get("stays")).map(({ key, n }) => ({ place: key, nights: n }))),
    pricingTiers: JSON.stringify(pairs(formData.get("pricingTiers")).map(({ key, n }) => ({ label: key, price: n }))),
    addOns: JSON.stringify(pairs(formData.get("addOns")).map(({ key, n }) => ({ label: key, price: n }))),
    termsSlug: optionalText(formData.get("termsSlug")),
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
