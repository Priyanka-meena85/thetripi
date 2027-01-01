import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import type { Role } from "@/lib/auth";
import type { User } from "@prisma/client";

const MAX_LOGIN_ATTEMPTS = 5;
const LOCKOUT_MINUTES = 15;

export type LoginAttemptResult =
  | { ok: true; user: User }
  | { ok: false; reason: "invalid" }
  | { ok: false; reason: "locked"; retryAfterMinutes: number };

export async function attemptLogin(email: string, password: string): Promise<LoginAttemptResult> {
  const user = await prisma.user.findUnique({ where: { email: email.trim().toLowerCase() } });
  if (!user) {
    // still hash to keep response timing similar whether or not the account exists
    await bcrypt.compare(password, "$2a$10$invalidinvalidinvalidinvalidinvalidinvalidinvalidinv");
    return { ok: false, reason: "invalid" };
  }

  if (user.lockedUntil && user.lockedUntil > new Date()) {
    return {
      ok: false,
      reason: "locked",
      retryAfterMinutes: Math.ceil((user.lockedUntil.getTime() - Date.now()) / 60_000),
    };
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    const failedLoginCount = user.failedLoginCount + 1;
    const lockedUntil = failedLoginCount >= MAX_LOGIN_ATTEMPTS ? new Date(Date.now() + LOCKOUT_MINUTES * 60_000) : null;
    await prisma.user.update({ where: { id: user.id }, data: { failedLoginCount, lockedUntil } });
    if (lockedUntil) return { ok: false, reason: "locked", retryAfterMinutes: LOCKOUT_MINUTES };
    return { ok: false, reason: "invalid" };
  }

  if (user.failedLoginCount > 0 || user.lockedUntil) {
    await prisma.user.update({ where: { id: user.id }, data: { failedLoginCount: 0, lockedUntil: null } });
  }
  return { ok: true, user };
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
