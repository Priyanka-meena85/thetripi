import { SignJWT, jwtVerify } from "jose";

export const ADMIN_SESSION_COOKIE = "thetripi_admin_session";

export type Role = "OWNER" | "STAFF";
export const ROLES = ["OWNER", "STAFF"] as const;

/** Admin sessions last one working day; the cookie uses the same lifetime. */
export const SESSION_HOURS = 12;

export type SessionPayload = {
  userId: string;
  role: Role;
  name: string;
};

function getSecretKey() {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("AUTH_SECRET must be set to at least 32 characters (openssl rand -base64 32).");
  }
  return new TextEncoder().encode(secret);
}

export async function createSessionToken(payload: SessionPayload) {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_HOURS}h`)
    .sign(getSecretKey());
}

export async function verifySessionToken(
  token: string | undefined | null
): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    if (
      typeof payload.userId !== "string" ||
      typeof payload.role !== "string" ||
      typeof payload.name !== "string"
    ) {
      return null;
    }
    return { userId: payload.userId, role: payload.role as Role, name: payload.name };
  } catch {
    return null;
  }
}
