import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import type { Role } from "@/lib/auth";

export async function verifyCredentials(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email: email.trim().toLowerCase() } });
  if (!user) return null;

  const valid = await bcrypt.compare(password, user.passwordHash);
  return valid ? user : null;
}

export async function getAllUsers() {
  return prisma.user.findMany({ orderBy: { createdAt: "asc" } });
}

export async function getUserById(id: string) {
  return prisma.user.findUnique({ where: { id } });
}

export async function createUser({
  name,
  email,
  password,
  role,
  phone,
  department,
}: {
  name: string;
  email: string;
  password: string;
  role: Role;
  phone?: string | null;
  department?: string | null;
}) {
  const passwordHash = await bcrypt.hash(password, 10);
  return prisma.user.create({
    data: {
      name,
      email: email.trim().toLowerCase(),
      passwordHash,
      role,
      phone: phone ?? null,
      department: department ?? null,
      joinedAt: new Date(),
    },
  });
}

export async function countOwners() {
  return prisma.user.count({ where: { role: "OWNER" } });
}
