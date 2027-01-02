"use server";

import { requireOwner, requireStaff } from "@/lib/session";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { oneOf, parseInput, requiredText } from "@/lib/validation";
import { TRIP_STATUSES } from "@/lib/departures";
import { isAllowedImageRef } from "@/lib/cloudinary";

const packageDataSchema = z.object({
  slug: requiredText("Slug").regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers and hyphens"),
  title: requiredText("Title"),
  price: z.number().positive("Price must be greater than zero").nullable(),
  nights: z.number().int().min(0, "Nights cannot be negative"),
  days: z.number().int().min(1, "Days must be at least 1").nullable(),
  oldPrice: z.number().positive("Old price must be greater than zero").nullable(),
  seatsLeft: z.number().int().min(0, "Seats left cannot be negative").nullable(),
  image: z.string().refine(isAllowedImageRef, "Cover image must be uploaded here").nullable(),
  gallery: z.string().refine(
    (json) => (JSON.parse(json) as string[]).every(isAllowedImageRef),
    "Gallery images must be uploaded here",
  ),
});

const itinerarySchema = z.array(
  z.object({
    day: z.coerce.number().int().min(1),
    title: z.string().trim().max(200),
    description: z.string().trim().max(5000),
  }),
);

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

  let rawItinerary: unknown = [];
  try {
    rawItinerary = JSON.parse(String(formData.get("itineraryJson") ?? "[]"));
  } catch {
    throw new Error("itinerary: The itinerary could not be read. Reload the page and try again.");
  }
  const parsedItinerary = itinerarySchema.safeParse(rawItinerary);
  if (!parsedItinerary.success) throw new Error("itinerary: Each itinerary day needs a day number and a title.");
  const itinerary = parsedItinerary.data;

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
    seatsLeft: seatsLeftRaw ? Number(seatsLeftRaw) : null,
    categories: JSON.stringify(categories),
    badge: badgeRaw || null,
    image: optionalText(formData.get("image")),
    gallery: JSON.stringify(lines(formData.get("gallery"))),
    overview: optionalText(formData.get("overview")),
    itinerary: JSON.stringify(itinerary),
    inclusions: JSON.stringify(lines(formData.get("inclusions"))),
    exclusions: JSON.stringify(lines(formData.get("exclusions"))),
    stays: JSON.stringify(pairs(formData.get("stays")).map(({ key, n }) => ({ place: key, nights: n }))),
    pricingTiers: JSON.stringify(pairs(formData.get("pricingTiers")).map(({ key, n }) => ({ label: key, price: n }))),
    addOns: JSON.stringify(pairs(formData.get("addOns")).map(({ key, n }) => ({ label: key, price: n }))),
    termsSlug: optionalText(formData.get("termsSlug")),
    status: oneOf(TRIP_STATUSES, formData.get("status"), "Status", "DRAFT"),
    travellerNotes: JSON.stringify(lines(formData.get("travellerNotes"))),
    internalNotes: optionalText(formData.get("internalNotes")),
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

  // Dates are added as departures on the edit page, which this sends the admin to next.
  const created = await prisma.package.create({ data: { ...data, startDates: "[]" } });
  revalidatePackagePaths(data.slug);
  redirect(`/admin/packages/${created.id}?saved=1#departures`);
}

export async function updatePackage(id: string, formData: FormData) {
  await requireStaff();
  const data = parsePackageForm(formData);
  parseInput(packageDataSchema, data);

  await prisma.package.update({ where: { id }, data });
  revalidatePackagePaths(data.slug);
  redirect(`/admin/packages/${id}?saved=1`);
}

export async function deletePackage(id: string) {
  await requireStaff();
  if (!(await requireOwner())) throw new Error("Only the owner can delete a package.");
  const pkg = await prisma.package.delete({ where: { id } });
  revalidatePackagePaths(pkg.slug);
}
