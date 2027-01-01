import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_SESSION_COOKIE, verifySessionToken, type Role, type SessionPayload } from "@/lib/auth";
import { prisma } from "@/lib/db";

/**
 * Resolve a session token to the *current* user. The JWT only proves who signed in;
 * whether they still exist and what role they hold comes from the database, so removing
 * a staff member or changing a role takes effect on their next request, not in 12 hours.
 */
export async function sessionFromToken(token: string | undefined | null): Promise<SessionPayload | null> {
  const claims = await verifySessionToken(token);
  if (!claims) return null;
  const user = await prisma.user.findUnique({
    where: { id: claims.userId },
    select: { id: true, name: true, role: true },
  });
  if (!user) return null;
  return { userId: user.id, name: user.name, role: user.role as Role };
}

export async function getSession() {
  const cookieStore = await cookies();
  return sessionFromToken(cookieStore.get(ADMIN_SESSION_COOKIE)?.value);
}

export async function requireOwner() {
  const session = await getSession();
  return session?.role === "OWNER" ? session : null;
}

/**
 * Guard for every admin server action.
 *
 * Server actions are public POST endpoints: anyone who knows an action's ID can call it
 * directly, so the /admin proxy (which only guards page navigations) is not enough.
 * Call this first in every action that isn't meant for anonymous visitors.
 */
export async function requireStaff(): Promise<SessionPayload> {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return session;
}
