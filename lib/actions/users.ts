"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { createUser, countOwners } from "@/lib/db/users";
import { logActivity } from "@/lib/db/activity";
import { requireOwner } from "@/lib/session";
import type { Role } from "@/lib/auth";

export async function inviteStaff(formData: FormData) {
  const owner = await requireOwner();
  if (!owner) throw new Error("Only the owner can manage staff accounts.");

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const role = (String(formData.get("role") ?? "STAFF").trim() as Role) || "STAFF";
  const phone = String(formData.get("phone") ?? "").trim() || null;
  const department = String(formData.get("department") ?? "").trim() || null;

  if (!name || !email || password.length < 4) {
    throw new Error("Name, email and a password (4+ characters) are required.");
  }

  const existing = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  if (existing) throw new Error("A user with that email already exists.");

  const user = await createUser({ name, email, password, role, phone, department });
  await logActivity({
    userId: owner.userId,
    action: "staff.invited",
    detail: `${owner.name} added ${user.name} (${user.role.toLowerCase()})`,
  });

  revalidatePath("/admin/staff");
}

export async function changeUserRole(id: string, formData: FormData) {
  const owner = await requireOwner();
  if (!owner) throw new Error("Only the owner can manage staff accounts.");

  const role = (String(formData.get("role") ?? "STAFF").trim() as Role) || "STAFF";
  const target = await prisma.user.findUnique({ where: { id } });
  if (!target) throw new Error("User not found.");

  if (target.role === "OWNER" && role !== "OWNER" && (await countOwners()) <= 1) {
    throw new Error("At least one owner account must remain.");
  }

  await prisma.user.update({ where: { id }, data: { role } });
  await logActivity({
    userId: owner.userId,
    action: "staff.role_changed",
    detail: `${owner.name} set ${target.name}'s role to ${role.toLowerCase()}`,
  });

  revalidatePath("/admin/staff");
}

export async function removeUser(id: string) {
  const owner = await requireOwner();
  if (!owner) throw new Error("Only the owner can manage staff accounts.");

  if (id === owner.userId) throw new Error("You can't remove your own account.");

  const target = await prisma.user.findUnique({ where: { id } });
  if (!target) return;

  if (target.role === "OWNER" && (await countOwners()) <= 1) {
    throw new Error("At least one owner account must remain.");
  }

  await prisma.user.delete({ where: { id } });
  await logActivity({
    userId: owner.userId,
    action: "staff.removed",
    detail: `${owner.name} removed ${target.name}`,
  });

  revalidatePath("/admin/staff");
}
