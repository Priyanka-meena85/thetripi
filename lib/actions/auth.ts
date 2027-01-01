"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_SESSION_COOKIE, SESSION_HOURS, createSessionToken, type Role } from "@/lib/auth";
import { assertWithinRateLimit } from "@/lib/rate-limit";
import { attemptLogin } from "@/lib/db/users";
import { logActivity } from "@/lib/db/activity";
import { getSession } from "@/lib/session";
import { safeAdminPath } from "@/lib/safe-redirect";

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const next = safeAdminPath(formData.get("next"));

  // Per-IP throttle in front of the per-account lockout, so one address can't
  // run through guesses (or keep the owner locked out) at full speed.
  try {
    await assertWithinRateLimit("login", 10, 15 * 60 * 1000);
  } catch {
    redirect(`/admin/login?error=throttled&next=${encodeURIComponent(next)}`);
  }

  const result = await attemptLogin(email, password);
  if (!result.ok) {
    if (result.reason === "locked") {
      redirect(`/admin/login?error=locked&retry=${result.retryAfterMinutes}&next=${encodeURIComponent(next)}`);
    }
    redirect(`/admin/login?error=1&next=${encodeURIComponent(next)}`);
  }
  const user = result.user;

  const token = await createSessionToken({
    userId: user.id,
    role: user.role as Role,
    name: user.name,
  });
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * SESSION_HOURS,
  });

  await logActivity({ userId: user.id, action: "auth.login", detail: `${user.name} signed in` });

  redirect(next);
}

export async function logoutAction() {
  const session = await getSession();
  if (session) {
    await logActivity({ userId: session.userId, action: "auth.logout", detail: `${session.name} signed out` });
  }

  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);
  redirect("/admin/login");
}
