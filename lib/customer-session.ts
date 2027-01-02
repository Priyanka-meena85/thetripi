import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { prisma } from "@/lib/db";

/** Traveller sessions (mobile OTP). Separate cookie and audience from the admin session. */
export const CUSTOMER_SESSION_COOKIE = "thetripi_customer_session";
const DAYS = 30;
const AUDIENCE = "thetripi-customer";

function key() {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) throw new Error("AUTH_SECRET must be set to at least 32 characters.");
  return new TextEncoder().encode(secret);
}

export async function startCustomerSession(customerId: string) {
  const token = await new SignJWT({ customerId })
    .setProtectedHeader({ alg: "HS256" })
    .setAudience(AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(`${DAYS}d`)
    .sign(key());
  (await cookies()).set(CUSTOMER_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: DAYS * 24 * 60 * 60,
  });
}

export async function endCustomerSession() {
  (await cookies()).delete(CUSTOMER_SESSION_COOKIE);
}

/** The signed-in traveller, re-read from the database (archived customers are signed out). */
export async function getCustomer() {
  const token = (await cookies()).get(CUSTOMER_SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { audience: AUDIENCE });
    if (typeof payload.customerId !== "string") return null;
    const customer = await prisma.customer.findUnique({ where: { id: payload.customerId } });
    return customer && !customer.isArchived ? customer : null;
  } catch {
    return null;
  }
}
