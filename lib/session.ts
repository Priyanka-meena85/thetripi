import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_SESSION_COOKIE, verifySessionToken, type SessionPayload } from "@/lib/auth";

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  return verifySessionToken(token);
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
