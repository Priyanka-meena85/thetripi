"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { createUser, countOwners } from "@/lib/db/users";
import { logActivity } from "@/lib/db/activity";
import { requireOwner, requireStaff } from "@/lib/session";
import { parseForm, requiredText, optionalText, optionalPhoneField, emailField } from "@/lib/validation";
import { ROLES } from "@/lib/auth";
import { oneOf } from "@/lib/validation";

const inviteStaffSchema = z.object({
  name: requiredText("Name"),
  email: emailField(),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: optionalText(),
  phone: optionalPhoneField(),
  department: optionalText(),
});

export async function inviteStaff(formData: FormData) {
  await requireStaff();
  const owner = await requireOwner();
  if (!owner) throw new Error("Only the owner can manage staff accounts.");

  const data = parseForm(inviteStaffSchema, formData);
  const name = data.name;
  const email = data.email;
  const password = data.password;
  const role = oneOf(ROLES, data.role, "Role", "STAFF");
  const phone = data.phone ?? null;
  const department = data.department ?? null;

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
  await requireStaff();
  const owner = await requireOwner();
  if (!owner) throw new Error("Only the owner can manage staff accounts.");

  const role = oneOf(ROLES, formData.get("role"), "Role", "STAFF");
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
  await requireStaff();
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
