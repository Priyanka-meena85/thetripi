"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { logActivity } from "@/lib/db/activity";
import { getSession, requireOwner, requireStaff } from "@/lib/session";
import { parseForm, optionalText, oneOf } from "@/lib/validation";
import { DEPARTURE_STATUSES, pickupPointsFromLines } from "@/lib/departures";

/** Blank → null, otherwise a whole number ≥ 0. */
const optionalCount = (label: string) =>
  z.preprocess(
    (v) => (typeof v === "string" && v.trim() === "" ? null : v),
    z.coerce.number({ message: `${label} must be a number` }).int(`${label} must be a whole number`).min(0, `${label} cannot be negative`).nullable(),
  );

const departureSchema = z.object({
  startDate: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a start date"),
  reportingTime: optionalText(),
  pickupPoints: z.string().optional(),
  seatsLeft: optionalCount("Seats left"),
  priceOverride: optionalCount("Price"),
  captainName: optionalText(),
  captainPhone: optionalText(),
  publicNote: optionalText(),
  internalNote: optionalText(),
});

function readDeparture(formData: FormData) {
  const d = parseForm(departureSchema, formData);
  return {
    startDate: d.startDate,
    reportingTime: d.reportingTime ?? null,
    pickupPoints: JSON.stringify(pickupPointsFromLines(d.pickupPoints ?? "")),
    seatsLeft: d.seatsLeft,
    priceOverride: d.priceOverride || null,
    status: oneOf(DEPARTURE_STATUSES, formData.get("status"), "Status", "OPEN"),
    captainName: d.captainName ?? null,
    captainPhone: d.captainPhone ?? null,
    publicNote: d.publicNote ?? null,
    internalNote: d.internalNote ?? null,
  };
}

/**
 * Keeps Package.startDates equal to the trip's open and sold-out departures, so anything
 * that still reads the plain date list (and the seed) agrees with the Departures tab.
 */
async function syncStartDates(packageId: string) {
  const rows = await prisma.departure.findMany({
    where: { packageId, status: { not: "CANCELLED" } },
    orderBy: { startDate: "asc" },
    select: { startDate: true },
  });
  const pkg = await prisma.package.update({
    where: { id: packageId },
    data: { startDates: JSON.stringify(rows.map((r) => r.startDate)) },
    select: { slug: true, destinationSlug: true },
  });
  revalidatePath(`/admin/packages/${packageId}`);
  revalidatePath("/admin/packages");
  revalidatePath(`/packages/${pkg.slug}`);
  revalidatePath("/packages");
  revalidatePath("/upcoming-trips");
  revalidatePath(`/destinations/${pkg.destinationSlug}`);
  revalidatePath("/");
  return pkg;
}

function duplicateDate(err: unknown) {
  return typeof err === "object" && err !== null && "code" in err && (err as { code?: string }).code === "P2002";
}

export async function createDeparture(packageId: string, formData: FormData) {
  await requireStaff();
  const session = await getSession();
  const data = readDeparture(formData);
  try {
    await prisma.departure.create({ data: { ...data, packageId } });
  } catch (err) {
    if (duplicateDate(err)) throw new Error("startDate: This trip already has a departure on that date");
    throw err;
  }
  const pkg = await syncStartDates(packageId);
  await logActivity({
    userId: session?.userId,
    action: "departure.created",
    detail: `${session?.name ?? "Someone"} added a ${data.startDate} departure to ${pkg.slug}`,
  });
}

export async function updateDeparture(id: string, formData: FormData) {
  await requireStaff();
  const session = await getSession();
  const data = readDeparture(formData);
  let departure;
  try {
    departure = await prisma.departure.update({ where: { id }, data });
  } catch (err) {
    if (duplicateDate(err)) throw new Error("startDate: This trip already has a departure on that date");
    throw err;
  }
  const pkg = await syncStartDates(departure.packageId);
  await logActivity({
    userId: session?.userId,
    action: "departure.updated",
    detail: `${session?.name ?? "Someone"} updated the ${data.startDate} departure of ${pkg.slug} (${data.status.toLowerCase()})`,
  });
}

/** Removing a departure outright is owner-only; staff mark it Cancelled instead. */
export async function deleteDeparture(id: string) {
  await requireStaff();
  const owner = await requireOwner();
  if (!owner) throw new Error("Only the owner can delete a departure. Mark it Cancelled instead.");
  const departure = await prisma.departure.delete({ where: { id } });
  const pkg = await syncStartDates(departure.packageId);
  await logActivity({
    userId: owner.userId,
    action: "departure.deleted",
    detail: `${owner.name} deleted the ${departure.startDate} departure of ${pkg.slug}`,
  });
}
